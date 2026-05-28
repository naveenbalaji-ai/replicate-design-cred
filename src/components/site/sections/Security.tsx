import { Lock, ShieldCheck, FileKey } from "lucide-react";
import { Reveal } from "../Reveal";

const items = [
  { icon: Lock, title: "256-bit encryption", desc: "Bank-grade encryption protects every transaction, end to end." },
  { icon: ShieldCheck, title: "Secure payments", desc: "PCI-DSS compliant rails so your money moves with zero compromise." },
  { icon: FileKey, title: "Data protection", desc: "You own your data. We never sell it. We never share it. Period." },
];

export function Security() {
  return (
    <section id="security" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--lime)] mb-5">· built on trust</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-bold leading-[1.02] text-[clamp(2rem,4.5vw,3.75rem)]">
              your money. your data.<br /><span className="text-muted-foreground">obsessively protected.</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl p-8 bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-[var(--lime)]/40 transition group">
                <div className="size-14 rounded-2xl border border-white/10 grid place-items-center mb-8 group-hover:border-[var(--lime)] transition">
                  <it.icon className="size-7 text-[var(--lime)]" strokeWidth={2} />
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">{it.title}</h3>
                <p className="text-muted-foreground">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
