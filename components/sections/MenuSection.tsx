import { GlassIcon } from "@/components/GlassIcon";
import { ProductControl } from "@/components/ProductControl";
import { CategoryNav } from "@/components/CategoryNav";
import { SectionHeading } from "@/components/SectionHeading";
import { formatK } from "@/lib/utils";
import type { Product } from "@/lib/types";

function groupByCategory(products: Product[]) {
  const map = new Map<string, { slug: string; label: string; items: Product[] }>();
  for (const p of products) {
    const g = map.get(p.category) ?? { slug: p.category, label: p.categoryLabel, items: [] };
    g.items.push(p);
    map.set(p.category, g);
  }
  return [...map.values()];
}

export function MenuSection({ products }: { products: Product[] }) {
  const groups = groupByCategory(products);

  return (
    <section id="menu" className="bg-paper py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading
          label="Menu"
          title="Pilih minumanmu"
          lead={
            <>
              Ketuk <b>Tambah</b>, atur jumlah langsung di menu, lalu pilih ukuran, susu, gula, es, dan add on saat checkout di
              keranjang. Cup dikirim hari ini dan dibuat setelah pembayaran diterima. Botol bisa dikirim besok.
            </>
          }
        />
        <CategoryNav categories={groups.map(({ slug, label }) => ({ slug, label }))} />

        <div className="space-y-14">
          {groups.map((g) => (
            <div key={g.slug} id={`cat-${g.slug}`} className="scroll-mt-(--anchor-offset)">
              <h3 className="font-display text-2xl mb-4">{g.label}</h3>
              <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((p) => (
                  <article key={p.id} className="flex flex-col justify-between gap-4 rounded-xl border border-ink/10 bg-white p-4">
                    <div className="flex items-start gap-4">
                      <GlassIcon id={p.id} recipe={p.glass} />
                      <div className="min-w-0">
                        <h4 className="font-display text-lg">{p.name}</h4>
                        {p.description && <p className="text-[13px] leading-snug text-muted">{p.description}</p>}
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-dashed border-ink/15 pt-4">
                      <div>
                        <b className="text-xl font-bold">{formatK(p.cupPrice)}</b>
                        {p.cupPrice !== p.bottlePrice && (
                          <small className="block text-xs font-semibold text-leaf-d">Botol {formatK(p.bottlePrice)}</small>
                        )}
                      </div>
                      <ProductControl product={p} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
