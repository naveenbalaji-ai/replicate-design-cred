import { Apple, Play, Star, Users } from "lucide-react";
import { Counter } from "../Counter";
import { Reveal } from "../Reveal";

const stats = [
  { icon: Apple, label: "App Store", val: 4.8, decimals: 1, suffix: " ★" },
  { icon: Play, label: "Play Store", val: 4.7, decimals: 1, suffix: " ★" },
  { icon: Users, label: "Members", val: 15, decimals: 0, suffix: "M+" },
  { icon: Star, label: "Reviews", val: 1.2, decimals: 1, suffix: "M+" },
];

export function Stats() {
  return (
    <section id="stats" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-6 md:p-8">
                <s.icon className="size-6 text-[var(--lime)] mb-4" />
                <div className="font-display text-4xl md:text-5xl font-bold">
                  <Counter to={s.val} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
