"use client";

import { cartStore } from "@/lib/cart-store";
import { useCart } from "@/lib/use-cart";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductControl({ product }: { product: Product }) {
  const { lines } = useCart();
  const qty = lines.reduce((s, l) => (l.productId === product.id ? s + l.qty : s), 0);

  if (qty === 0) {
    return (
      <button type="button" onClick={() => cartStore.add(product)} className={cn(btn.primary, btn.sm)}>
        + Tambah
      </button>
    );
  }
  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border-[1.5px] border-leaf-d bg-white">
      <button type="button" aria-label={`Kurangi ${product.name}`} onClick={() => cartStore.decrement(product.id)} className="size-11 text-xl text-leaf-d cursor-pointer">−</button>
      <b className="min-w-8 text-center text-[15px]" aria-live="polite">{qty}</b>
      <button type="button" aria-label={`Tambah ${product.name}`} onClick={() => cartStore.add(product)} className="size-11 text-xl text-leaf-d cursor-pointer">+</button>
    </div>
  );
}
