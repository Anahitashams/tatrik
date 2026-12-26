import { ShieldCheck, Sparkles, Truck } from "lucide-react";
import PotteryWheelArt from "./art/PotteryWheelArt";
import SectionGlimmer from "./SectionGlimmer";

const perks = [
  { icon: Sparkles, text: "هر قطعه دست‌ساز و یکتاست" },
  { icon: Truck, text: "ارسال با بسته‌بندی ایمن به سراسر ایران" },
  { icon: ShieldCheck, text: "ورود بدون رمز، فقط با کد پیامکی" },
];

// The login/verify shell: a two-pane "pot" card sitting on a colorful,
// slow-drifting aurora wash instead of a flat white box - the same bold
// clay/sky/blossom treatment used for section backgrounds elsewhere, scaled
// down and kept behind a soft card so the form stays easy to read.
export default function AuthShell({ note, children }) {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
      <div className="aurora-field opacity-40">
        <span className="aurora-blob aurora-blob-sky" />
        <span className="aurora-blob aurora-blob-clay" />
        <span className="aurora-blob aurora-blob-sand" />
      </div>

      {/* Soft blossom glow tucked behind the card's top-right corner - the
          one extra pink accent this page needed. */}
      <div
        className="pointer-events-none absolute right-6 top-16 -z-[1] h-56 w-56 rounded-full opacity-50 blur-[70px] md:right-16 md:top-24 md:h-72 md:w-72"
        style={{ background: "radial-gradient(circle, rgba(227,175,188,0.55), transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Gradient-bordered card: a 1px clay->sky->blossom ring around the
          familiar card-pot shape, instead of a plain hairline border. */}
      <div className="relative mx-auto rounded-[2.6rem_2.6rem_1.35rem_1.35rem] bg-gradient-to-br from-clay/40 via-sky/35 to-blossom/50 p-[1.5px] shadow-[0_30px_70px_-32px_rgba(55,51,44,0.28)]">
        <div className="card-pot relative mx-auto grid grid-cols-1 overflow-hidden shadow-none md:grid-cols-[1fr_1.15fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-dust-light/60 via-paper to-blossom-light/25 p-10 md:flex">
            <div
              className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(111,163,199,0.35), transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative">
              <p className="font-display text-2xl text-ink">خاک</p>
              <p className="mt-1 text-xs tracking-wide text-ink-soft">کارگاه سفالگری دست‌ساز</p>
              <SectionGlimmer className="mt-5 max-w-[8rem]" tone="blossom" />
            </div>

            <PotteryWheelArt className="relative mx-auto w-full max-w-[16rem]" />

            <div className="relative space-y-4">
              <p className="text-sm leading-7 text-ink-soft">
                {note || "هر حساب، مثل هر کوزه، با یک چرخش ساده شکل می‌گیرد."}
              </p>
              <ul className="space-y-2.5 border-t border-ink/10 pt-4">
                {perks.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 text-xs text-ink-soft">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-clay-dark ring-1 ring-ink/10">
                      <Icon size={14} strokeWidth={2} />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative p-6 sm:p-10 md:p-16">
            {/* Mobile-only brand mark, since the illustration pane is hidden below md */}
            <div className="mb-8 flex items-center gap-3 md:hidden">
              <span className="font-display text-xl text-ink">خاک</span>
              <span className="h-px flex-1 bg-ink/10" />
              <span className="text-[11px] text-ink-soft">کارگاه سفالگری دست‌ساز</span>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
