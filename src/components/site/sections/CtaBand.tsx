import { ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { MagneticButton } from "../MagneticButton";
import { NeoButton } from "../NeoButton";

export function CtaBand() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-black bg-[var(--lime)] text-black p-10 md:p-16 shadow-[12px_12px_0_0_#000]">
            <div className="grid lg:grid-cols-[1.4fr,1fr] gap-10 items-end">
              <h2 className="font-display font-black leading-[0.95] text-[clamp(2.2rem,6vw,5rem)]">
                join the most<br />rewarding club<br />in india.
              </h2>
              <div>
                <p className="mb-8 text-black/70 max-w-md">
                  Apply for membership in under two minutes. We'll know
                  if you're a fit.
                </p>
                <MagneticButton>
                  <NeoButton variant="dark">
                    Apply for membership <ArrowRight className="size-4" />
                  </NeoButton>
                </MagneticButton>
              </div>
            </div>
            <div className="absolute -bottom-32 -right-32 size-80 rounded-full bg-black/10" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
