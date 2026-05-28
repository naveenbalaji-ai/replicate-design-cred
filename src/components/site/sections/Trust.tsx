import { Reveal, WordReveal } from "../Reveal";
import trustImg from "@/assets/trust-visual.jpg";

export function Trust() {
  return (
    <section id="trust" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Reveal>
            <div className="inline-block text-xs uppercase tracking-[0.3em] text-[var(--lime)] mb-6">
              · the club
            </div>
          </Reveal>
          <h2 className="font-display font-bold text-balance leading-[1] text-[clamp(2.2rem,5vw,4.5rem)]">
            <WordReveal text="a community of india's" className="block" />
            <WordReveal text="most trustworthy" className="block text-muted-foreground" />
            <WordReveal text="& creditworthy." className="block" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-lg text-muted-foreground text-lg">
              we don't believe everyone deserves the best. but everyone in
              X-CRED does. members enjoy rewards, experiences, and a financial
              life curated for the top 1%.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-6 text-sm">
              {["750+ credit score", "verified identity", "by invitation"].map((t) => (
                <div key={t} className="glass rounded-full px-4 py-2 text-muted-foreground">
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-[var(--violet-accent)]/30 to-[var(--lime)]/10 blur-2xl" />
            <img
              src={trustImg}
              alt="Premium stacked cards"
              loading="lazy"
              width={1280}
              height={1280}
              className="relative rounded-3xl w-full border border-white/10"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
