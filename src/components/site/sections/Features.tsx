import { CreditCard, Gift, Wallet, TrendingUp, Smartphone, Coins } from "lucide-react";
import { TiltCard } from "../TiltCard";
import { Reveal } from "../Reveal";

const items = [
  { icon: CreditCard, title: "Bill Payments", desc: "Pay every credit card bill in seconds and earn back on every rupee.", color: "from-lime-300/20 to-transparent" },
  { icon: Gift, title: "Rewards", desc: "Unlock curated rewards from over 1,200 premium brands you actually love.", color: "from-violet-400/20 to-transparent" },
  { icon: Wallet, title: "Cashback", desc: "Real cashback in your wallet. No points, no expiry, no nonsense.", color: "from-emerald-400/20 to-transparent" },
  { icon: TrendingUp, title: "Credit Score", desc: "Track your score in real-time with insights that move the needle.", color: "from-cyan-400/20 to-transparent" },
  { icon: Smartphone, title: "UPI Payments", desc: "The fastest, most rewarding UPI in your pocket. Built for power users.", color: "from-fuchsia-400/20 to-transparent" },
  { icon: Coins, title: "X-CRED Coins", desc: "Earn coins on every action. Redeem for cards, gifts, and rare drops.", color: "from-yellow-300/20 to-transparent" },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-2xl mb-16">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--lime)] mb-5">· what's inside</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-bold leading-[1.02] text-[clamp(2rem,4.5vw,3.75rem)]">
              everything for your<br />financial life, in one app.
            </h2>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <TiltCard className="group h-full">
                <div className="relative h-full glass rounded-2xl p-7 overflow-hidden transition hover:border-white/20">
                  <div className={`absolute -top-20 -right-20 size-60 rounded-full bg-gradient-radial ${it.color} opacity-0 group-hover:opacity-100 transition duration-500`}
                    style={{ background: `radial-gradient(circle, var(--lime) 0%, transparent 60%)`, opacity: 0 }}
                  />
                  <div className="relative">
                    <div className="size-12 rounded-xl bg-[var(--lime)] text-black grid place-items-center mb-6 group-hover:scale-110 transition">
                      <it.icon className="size-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2">{it.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{it.desc}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
