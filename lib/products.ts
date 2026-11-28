import "server-only";
import type { DocumentSnapshot, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { getAdminDb, isFirebaseConfigured } from "./firebase-admin";
import { MENU } from "./menu-data";
import { ProductDocSchema } from "./schemas";
import type { Product } from "./types";

function fromDoc(id: string, data: unknown): Product | null {
  const parsed = ProductDocSchema.safeParse(data);
  return parsed.success ? { id, ...parsed.data } : null;
}

/** Untuk render halaman. Jika Firestore gagal, tampilkan katalog bawaan agar landing page tetap hidup. */
export async function getProducts(): Promise<Product[]> {
  if (!isFirebaseConfigured()) return MENU;
  try {
    const snap = await getAdminDb().collection("products").where("available", "==", true).get();
    const list = snap.docs
      .map((d: QueryDocumentSnapshot) => fromDoc(d.id, d.data()))
      .filter((p: Product | null): p is Product => p !== null)
      .sort((a: Product, b: Product) => a.sort - b.sort);
    return list.length > 0 ? list : MENU;
  } catch (err) {
    console.error("[products] Firestore gagal, pakai katalog bawaan:", err);
    return MENU;
  }
}

/** Untuk order. Tidak ada fallback: harga harus berasal dari sumber otoritatif. */
export async function getProductsByIds(ids: string[]): Promise<Map<string, Product>> {
  const unique = [...new Set(ids)];
  const map = new Map<string, Product>();

  if (!isFirebaseConfigured()) {
    for (const p of MENU) if (unique.includes(p.id)) map.set(p.id, p);
    return map;
  }

  const db = getAdminDb();
  const snaps = await db.getAll(...unique.map((id) => db.collection("products").doc(id)));
  for (const s of snaps as DocumentSnapshot[]) {
    if (!s.exists) continue;
    const p = fromDoc(s.id, s.data());
    if (p) map.set(p.id, p);
  }
  return map;
}
