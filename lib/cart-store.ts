"use client";

import { defaultOptions, isDefaultOptions, normalizeOptions } from "./pricing";
import type { CartLine, LineOptions, Product } from "./types";

const KEY = "abbeys_cart_v2";
const EVENT = "abbeys_cart_changed";
const MAX_QTY = 500;
const EMPTY: CartLine[] = [];

let cacheRaw: string | null = null;
let cacheLines: CartLine[] = EMPTY;
let counter = 0;

const newId = () => `l${Date.now().toString(36)}${(counter++).toString(36)}`;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

/** Baca & bersihkan data localStorage. Harga TIDAK pernah disimpan; server menghitung ulang. */
function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    const out: CartLine[] = [];
    for (const row of data) {
      if (!isRecord(row) || typeof row.productId !== "string" || typeof row.qty !== "number") continue;
      const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(row.qty)));
      out.push({
        id: typeof row.id === "string" ? row.id : newId(),
        productId: row.productId,
        qty,
        sz: (row.sz as LineOptions["sz"]) ?? "",
        milk: (row.milk as LineOptions["milk"]) ?? "",
        sugar: (row.sugar as LineOptions["sugar"]) ?? "",
        ice: (row.ice as LineOptions["ice"]) ?? "",
        shot: ([0, 1, 2, 3].includes(Number(row.shot)) ? Number(row.shot) : 0) as LineOptions["shot"],
        foam: (row.foam as LineOptions["foam"]) ?? "",
      });
    }
    return out;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): CartLine[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cacheLines;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheLines = parse(raw);
  }
  return cacheLines;
}

function write(lines: CartLine[]) {
  try {
    const raw = JSON.stringify(lines);
    localStorage.setItem(KEY, raw);
    cacheRaw = raw;
  } catch {
    /* storage penuh / diblokir: abaikan */
  }
  cacheLines = lines.length ? lines : EMPTY;
  window.dispatchEvent(new Event(EVENT));
}

export const cartStore = {
  getSnapshot,
  getServerSnapshot: (): CartLine[] => EMPTY,

  subscribe(cb: () => void): () => void {
    window.addEventListener(EVENT, cb);
    window.addEventListener("storage", cb);
    return () => {
      window.removeEventListener(EVENT, cb);
      window.removeEventListener("storage", cb);
    };
  },

  add(p: Product) {
    const lines = [...getSnapshot()];
    const same = lines.filter((l) => l.productId === p.id);
    const target = same.find((l) => isDefaultOptions(p, l)) ?? same[same.length - 1];
    if (target) {
      write(lines.map((l) => (l.id === target.id ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l)));
    } else {
      write([...lines, { id: newId(), productId: p.id, qty: 1, ...defaultOptions(p) }]);
    }
  },

  decrement(productId: string) {
    const lines = getSnapshot();
    const idx = lines.map((l) => l.productId).lastIndexOf(productId);
    if (idx < 0) return;
    const next = lines.map((l, i) => (i === idx ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0);
    write(next);
  },

  setQty(id: string, qty: number) {
    const q = Math.floor(qty);
    write(
      getSnapshot()
        .map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, q) } : l))
        .filter((l) => l.qty >= 1),
    );
  },

  setOption<K extends keyof LineOptions>(id: string, product: Product, key: K, value: LineOptions[K]) {
    write(
      getSnapshot().map((l) => {
        if (l.id !== id) return l;
        const opts = normalizeOptions(product, { ...l, [key]: value });
        return { ...l, ...opts };
      }),
    );
  },

  remove(id: string) {
    write(getSnapshot().filter((l) => l.id !== id));
  },

  clear() {
    write([]);
  },
};
