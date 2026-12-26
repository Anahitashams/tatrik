const values = [
  {
    title: "کاملاً دست‌ساز",
    text: "هیچ قالب یا تولید انبوهی در کار نیست؛ هر قطعه از ابتدا تا انتها زیر دست یک نفر شکل می‌گیرد.",
  },
  {
    title: "لعاب طبیعی",
    text: "لعاب‌ها را خودمان از خاکستر گیاهی و مواد معدنی می‌سازیم، بدون رنگ‌دانه‌ی مصنوعی.",
  },
  {
    title: "تولید محدود",
    text: "هر کوره حداکثر چهل قطعه جا می‌گیرد؛ به همین دلیل برخی مدل‌ها زودتر تمام می‌شوند.",
  },
  {
    title: "ماندگار",
    text: "بدنه‌ی ضخیم و پخت بالا، این ظرف‌ها را برای استفاده‌ی روزمره و سال‌ها دوام می‌دهد.",
  },
];

import Reveal from "./Reveal";
import SectionGlimmer from "./SectionGlimmer";

export default function Values() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
      <Reveal>
        <SectionGlimmer className="mb-3" tone="blossom" />
        <h2 className="font-display text-3xl text-ink md:text-4xl">آنچه برایمان مهم است</h2>
      </Reveal>

      <div className="mt-10 divide-y divide-ink/10 border-t border-ink/10">
        {values.map((value, index) => {
          const dotColors = ["bg-blossom", "bg-sky", "bg-clay", "bg-blossom-dark"];
          return (
          <Reveal
            as="div"
            key={value.title}
            delay={0.06 * index}
            className="group grid gap-2 py-7 md:grid-cols-[1fr_2fr] md:items-baseline md:gap-8"
          >
            <h3 className="flex items-center gap-3 text-lg text-ink">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150 ${dotColors[index % dotColors.length]}`}
                aria-hidden="true"
              />
              {value.title}
            </h3>
            <p className="text-ink-soft leading-7">{value.text}</p>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
