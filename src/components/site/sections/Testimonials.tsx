import { Reveal } from "../Reveal";

const quotes = [
  { name: "Arjun M.", role: "Founder", text: "I cleared three card bills in 45 seconds and walked out with real cashback. This is what fintech should feel like." },
  { name: "Priya K.", role: "Designer", text: "The UI alone is worth the membership. Everything snaps, everything pops. Pure obsession." },
  { name: "Rohan S.", role: "Investor", text: "My credit score went from 720 to 810 in eight months just by following the insights." },
  { name: "Meera D.", role: "Doctor", text: "The rewards are absurdly good. Got a weekend at a 5-star for paying my bills on time." },
  { name: "Vikram J.", role: "Engineer", text: "Finally a finance app that respects your time and your intelligence." },
  { name: "Ananya R.", role: "Writer", text: "Felt exclusive from day one. The waitlist was worth it." },
];

export function Testimonials() {
  const row = [...quotes, ...quotes];
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 mb-12">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--lime)] mb-5">· the verdict</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-bold leading-[1.02] text-[clamp(2rem,4.5vw,3.75rem)] max-w-3xl">
            members say it best.
          </h2>
        </Reveal>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        <div className="flex gap-5 marquee w-max">
          {row.map((q, i) => (
            <div key={i} className="glass rounded-2xl p-6 w-[340px] md:w-[400px] shrink-0">
              <div className="text-[var(--lime)] mb-3">★★★★★</div>
              <p className="text-sm md:text-base leading-relaxed">"{q.text}"</p>
              <div className="mt-6 text-sm">
                <div className="font-bold">{q.name}</div>
                <div className="text-muted-foreground text-xs">{q.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
