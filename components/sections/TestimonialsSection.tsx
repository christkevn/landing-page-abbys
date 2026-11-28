import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialSpotlight, type Spotlight } from "./TestimonialSpotlight";

const quotes: Array<{ text: string; tag: string; name: string }> = [
  { text: "Enak sih matchanya. Cuma after taste-nya beda dari matcha lain, lebih kerasa. Sulit dijelaskan.", tag: "Matcha", name: "Ketrin" },
  { text: "Kopinya pas banget, rasanya juga enak banget. Manis kopinya pas, rasa pahit dari kopinya juga kerasa, jadi cocok di lidahku.", tag: "Kopi", name: "Abigail" },
  { text: "Enak matchanya, nggak pahit, manisnya pas. Susunya creamy.", tag: "Matcha", name: "Yohanes" },
  { text: "Kopinya enak, nggak manis, nggak bikin mules kayak brand sebelah.", tag: "Kopi", name: "Pelanggan Abby’s" },
  { text: "Aku dasarnya nggak suka kopi, jadi aku suka matchanya. Creamy, enak.", tag: "Matcha", name: "Michi" },
  { text: "Menurutku balance-nya pas, susu dan kopinya.", tag: "Kopi", name: "Kenny" },
  { text: "Mantaps matchanya, cocok rasanya.", tag: "Matcha", name: "Rastra" },
  { text: "Enak banget. Cokelatnya sesuai request, pahit.", tag: "Cokelat", name: "Yenny" },
  { text: "Sudah enak rasanya. Manisnya juga sebenarnya sudah pas.", tag: "Kopi", name: "Tian" },
  { text: "Enak, Mas, kopinya.", tag: "Kopi", name: "Rahmad" },
  { text: "Rating kopi menurutku 8–9 sih. Kopinya seger, enak, trus manisnya pas. Pahitnya normal, cocok kalo lagi pengen kopi yang seger, nggak terlalu pahit tapi masih ada feel pahit dan masih ada manis sedikit.", tag: "Kopi", name: "Pelanggan Abby’s" },
  { text: "Aku suka banget yang peach tea, beneran kayak yang pernah aku minum di cafe. Paling suka yang peach tea!", tag: "Tea", name: "Pelanggan Abby’s" },
  { text: "Botolmu lho apik ko, tebel. Worth it puolll!", tag: "Botol", name: "Pelanggan Abby’s" },
  { text: "Jujur enak, kek aku suka cokelat agak pait begini. Tapi ada feel kayak wheaty-nya. Sebenernya tetep enak, cuma untuk seleraku aku lebih suka yang nggak wheaty. Tapi ini udah enak, mantep!", tag: "Cokelat", name: "Pelanggan Abby’s" },
  { text: "Enak banget kopinya. Mantapp dahh!", tag: "Kopi", name: "Pelanggan Abby’s" },
  { text: "Gapapa, enak kok. Masih enak kok, cuma kurang kerasa strobine-nya.", tag: "Matcha", name: "Pelanggan Abby’s" },
  { text: "Kopinya juga enak kok, masih seleraku.", tag: "Kopi", name: "Pelanggan Abby’s" },
];

/** Kutipan pilihan yang berputar di highlight; sisanya tampil di grid. Semua teks dari testimoni asli. */
const SPOTLIGHT: Spotlight[] = [
  { text: "Sebagai pecinta matcha garis keras, ini rasanya udah nge-matcha banget. Rasa matchanya dapet banget. Suka banget.", name: "Kezia, pecinta matcha" },
  { text: "Kopinya pas banget, rasanya juga enak banget. Manis kopinya pas, rasa pahit dari kopinya juga kerasa, jadi cocok di lidahku.", name: "Abigail" },
  { text: "Aku dasarnya nggak suka kopi, jadi aku suka matchanya. Creamy, enak.", name: "Michi" },
  { text: "Aku suka banget yang peach tea, beneran kayak yang pernah aku minum di cafe. Paling suka yang peach tea!", name: "Pelanggan Abby’s" },
  { text: "Botolmu lho apik ko, tebel. Worth it puolll!", name: "Pelanggan Abby’s" },
];
const SPOTLIGHT_TEXTS = new Set(SPOTLIGHT.map((q) => q.text));

export function TestimonialsSection() {
  const rest = quotes.filter((q) => !SPOTLIGHT_TEXTS.has(q.text));
  return (
    <section id="testimoni" className="bg-paper py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading
          label="Testimoni"
          title="Kata mereka yang sudah mencoba"
          lead="Dari teman, keluarga, dan pelanggan pertama kami. Kopi dan matcha Abby’s, apa adanya."
        />
        <TestimonialSpotlight items={SPOTLIGHT} />
        <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
          {rest.map((q, i) => (
            <figure key={i} className="mb-4 break-inside-avoid rounded-xl border border-ink/10 bg-white p-5">
              <blockquote className="mb-3 text-[15px] leading-relaxed">“{q.text}”</blockquote>
              <figcaption className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
                <span className="rounded-full border border-ink/10 bg-paper px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">{q.tag}</span>
                {q.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-copper/30 bg-copper/10 px-5 py-4 text-sm">
          <b>Mau yang tidak terlalu manis? </b>Bisa. Pilih Less sugar atau Less sweet di keranjang saat memesan.
        </p>
      </div>
    </section>
  );
}
