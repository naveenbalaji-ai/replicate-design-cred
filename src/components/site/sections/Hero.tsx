import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { NeoButton } from "../NeoButton";
import { MagneticButton } from "../MagneticButton";
import heroCard from "@/assets/hero-card-1.jpg";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const glowX = useTransform(sx, (v) => `${v}px`);
  const glowY = useTransform(sy, (v) => `${v}px`);

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20"
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
    >
      {/* mouse-follow glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-0 size-[500px] rounded-full blur-3xl opacity-30"
        style={{
          left: glowX,
          top: glowY,
          x: "-50%",
          y: "-50%",
          background: "radial-gradient(circle, oklch(0.92 0.18 122 / 0.5), transparent 60%)",
        }}
      />
      {/* gradient orbs */}
      <div className="absolute -top-40 -left-40 size-[600px] rounded-full bg-[oklch(0.65_0.25_295/0.25)] blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 size-[400px] rounded-full bg-[oklch(0.92_0.18_122/0.15)] blur-[120px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-[1.2fr,1fr] gap-12 items-center w-full relative">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-widest text-muted-foreground mb-6"
          >
            <Sparkles className="size-3.5 text-[var(--lime)]" />
            Members only · invitation pending
          </motion.div>

          <h1 className="font-display font-bold text-balance leading-[0.95] text-[clamp(2.6rem,7vw,6rem)]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              pay smarter.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              get rewarded
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[var(--lime)]"
            >
              like royalty.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground"
          >
            a members-only club for the most trustworthy. settle credit card
            bills, run your finances, and earn rewards built for a high-trust
            life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <MagneticButton>
              <NeoButton>
                Join the club <ArrowRight className="size-4" />
              </NeoButton>
            </MagneticButton>
            <a href="#features" className="text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition">
              explore features →
            </a>
          </motion.div>
        </div>

        <div className="relative h-[420px] md:h-[560px] lg:h-[600px]">
          <motion.img
            src={heroCard}
            alt="Premium card"
            width={896}
            height={1216}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-[480px] rounded-3xl object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            animate={{
              opacity: 1, scale: 1, rotate: -6,
              y: [0, -14, 0],
            }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 1 },
              rotate: { duration: 1 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
          />
          {/* floating mini cards */}
          <motion.div
            className="absolute top-6 left-2 md:left-0 glass rounded-2xl p-4 w-48 z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.6 },
              x: { duration: 0.6, delay: 0.6 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">cashback earned</div>
            <div className="font-display text-2xl font-bold mt-1">₹ 12,480</div>
            <div className="text-xs text-[var(--lime)] mt-1">+8.2% this month</div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 left-6 md:left-12 glass rounded-2xl p-4 w-56 z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.8 },
              x: { duration: 0.6, delay: 0.8 },
              y: { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
            }}
          >
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-[var(--lime)]" />
              <div>
                <div className="text-xs text-muted-foreground">credit score</div>
                <div className="font-display text-lg font-bold">812 · excellent</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
