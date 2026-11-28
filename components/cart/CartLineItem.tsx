"use client";

import { TrashIcon } from "@/components/icons";
import { cartStore } from "@/lib/cart-store";
import { BOTTLE, CUP, hasPackaging } from "@/lib/pricing";
import { formatK, formatRupiah } from "@/lib/utils";
import type { Foam, Ice, Milk, Shot, Size, Sugar } from "@/lib/types";
import { Chips } from "./Chips";
import type { CartRow } from "./CartProvider";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-3">
      <small className="mb-1.5 block text-xs font-semibold text-muted">{title}</small>
      {children}
    </div>
  );
}

export function CartLineItem({ row }: { row: CartRow }) {
  const { line, product: p, priced } = row;
  const bottle = line.sz === BOTTLE;
  const set = <K extends "sz" | "milk" | "sugar" | "ice" | "shot" | "foam">(k: K, v: Parameters<typeof cartStore.setOption<K>>[3]) =>
    cartStore.setOption(line.id, p, k, v);
  const diff = p.cupPrice !== p.bottlePrice;

  const sizeOpts: ReadonlyArray<readonly [Size, string]> = p.noBottle
    ? [[CUP, "Cup 400ml (botol tidak tersedia)"]]
    : [
        [CUP, "Cup 400ml" + (diff ? ` · ${formatK(p.cupPrice)}` : "")],
        [BOTTLE, "Botol 200ml" + (diff ? ` · ${formatK(p.bottlePrice)}` : "")],
      ];

  return (
    <li className="py-4">
      <div className="flex items-start justify-between gap-2">
        <b className="font-display text-lg">{p.name}</b>
        <button type="button" onClick={() => cartStore.remove(line.id)} aria-label={`Hapus ${p.name}`} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/10 bg-white text-[#b3402f]">
          <TrashIcon />
        </button>
      </div>

      {hasPackaging(p) && (
        <Row title="Packaging"><Chips label="Packaging" options={sizeOpts} value={line.sz} onChange={(v) => set("sz", v)} /></Row>
      )}
      {p.sugar > 0 && (
        <Row title={p.sugar === 2 ? "Sweet level" : "Sugar level"}>
          <Chips<Sugar>
            label="Tingkat manis"
            value={line.sugar}
            onChange={(v) => set("sugar", v)}
            options={p.sugar === 2 ? [["", "Normal sweet"], ["Less sweet", "Less sweet"]] : [["", "Gula normal"], ["Less sugar", "Less sugar"], ["No sugar", "No sugar"]]}
          />
        </Row>
      )}
      {p.milk && (
        <Row title="Pilihan susu">
          <Chips<Milk> label="Pilihan susu" value={line.milk} onChange={(v) => set("milk", v)} options={[["", "Susu biasa"], ["Oatmilk", "Oatmilk (gratis)"], ["Almond Milk", "Almond +5K"]]} />
        </Row>
      )}
      {priced.isCup && (
        <Row title="Ice level">
          <Chips<Ice> label="Ice level" value={line.ice} onChange={(v) => set("ice", v)} options={[["", "Es normal"], ["Less ice", "Less ice"], ["No ice", "No ice"]]} />
        </Row>
      )}
      {(p.espresso || (p.foam > 0 && !bottle)) && <p className="mt-4 text-xs font-bold uppercase tracking-wider text-copper">Add on</p>}
      {p.espresso && (
        <Row title="Espresso shot">
          <Chips<Shot> label="Espresso shot" value={line.shot} onChange={(v) => set("shot", v)} options={[[0, "Tanpa shot"], [1, "+1 shot (+5K)"], [2, "+2 shot (+10K)"], [3, "+3 shot (+15K)"]]} />
        </Row>
      )}
      {p.foam > 0 && !bottle && (
        <Row title="Foam">
          <Chips<Foam>
            label="Foam"
            value={line.foam}
            onChange={(v) => set("foam", v)}
            options={(() => {
              const g = p.foam === 2 ? " (ganti, gratis)" : " (+3K)";
              return [["", p.foam === 2 ? "Foam bawaan" : "Tanpa foam"], ["Foam Caramel", "Foam Caramel" + g], ["Foam Vanilla", "Foam Vanilla" + g], ["Foam Seasalt", "Foam Seasalt" + g]];
            })()}
          />
        </Row>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="inline-flex items-center overflow-hidden rounded-full border-[1.5px] border-leaf-d bg-white">
          <button type="button" aria-label="Kurangi" onClick={() => cartStore.setQty(line.id, line.qty - 1)} className="size-11 cursor-pointer text-xl text-leaf-d">−</button>
          <input
            type="number"
            min={1}
            max={500}
            inputMode="numeric"
            value={line.qty}
            aria-label={`Jumlah ${p.name}`}
            onChange={(e) => {
              const n = Math.floor(Number(e.target.value));
              if (Number.isFinite(n)) cartStore.setQty(line.id, n);
            }}
            className="w-12 border-0 bg-transparent text-center text-[15px] font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" aria-label="Tambah" onClick={() => cartStore.setQty(line.id, line.qty + 1)} className="size-11 cursor-pointer text-xl text-leaf-d">+</button>
        </div>
        <div className="text-right font-bold">
          {formatRupiah(priced.total)}
          <small className="block text-xs font-medium text-muted">{line.qty} x {formatRupiah(priced.unit)}</small>
        </div>
      </div>
    </li>
  );
}
