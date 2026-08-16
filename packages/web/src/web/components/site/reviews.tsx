import { Star } from "lucide-react";
import { reviews } from "../../lib/restaurant";
import { Reveal } from "./reveal";

export function Reviews() {
  return (
    <section className="grain relative bg-char-2">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-28">
        <Reveal>
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-ember text-ember" />
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-cream/50">
              4,8 z 612 hodnocení
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-14">
          {reviews.map((r, i) => (
            <Reveal key={r.author} delay={i * 0.09}>
              <blockquote className="border-l-2 border-brick pl-6">
                <p className="font-display text-lg leading-[1.5] text-cream/90 md:text-xl">
                  „{r.text}“
                </p>
                <footer className="mt-4 text-[11px] uppercase tracking-[0.22em] text-sand">
                  {r.author} · {r.source}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
