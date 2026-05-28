import { motion } from "framer-motion";
import { ArrowUpRight, Github, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { Reveal } from "../Reveal";

const cols = [
  {
    title: "company",
    links: ["About", "Careers", "Press", "Blog"],
  },
  {
    title: "product",
    links: ["Features", "Rewards", "Security", "Download"],
  },
  {
    title: "legal",
    links: ["Privacy Policy", "Terms", "Cookies", "Licenses"],
  },
];

const socials = [
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Youtube, label: "YouTube" },
  { Icon: Github, label: "GitHub" },
];

const badges = ["RBI Regulated", "PCI-DSS", "256-bit SSL", "ISO 27001"];

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* top gradient border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--lime)]/40 to-transparent" />

      {/* background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-[var(--lime)]/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 pt-16 pb-8">

        {/* big tagline row */}
        <Reveal>
          <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8 border-b border-white/10 pb-14">
            <div>
              <div className="font-display text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.92] tracking-tight">
                X-CRED<span className="text-[var(--lime)]">.</span>
              </div>
              <p className="mt-4 max-w-sm text-muted-foreground text-sm leading-relaxed">
                A members-only club rewarding India's most trustworthy.
                Built with obsession for the top 1%.
              </p>
            </div>

            {/* trust badges */}
            <div className="flex flex-wrap gap-2">
              {badges.map((b) => (
                <div
                  key={b}
                  className="glass rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
                >
                  {b}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* main grid */}
        <div className="grid grid-cols-2 md:grid-cols-[2fr,1fr,1fr,1fr] gap-10 mb-16">

          {/* newsletter col */}
          <Reveal className="col-span-2 md:col-span-1">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">stay in the loop</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="glass rounded-lg px-4 py-2.5 text-sm flex-1 min-w-0 placeholder:text-muted-foreground/50 focus:outline-none focus:border-[var(--lime)]/50 transition"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="neo rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wide shrink-0"
              >
                Join
              </motion.button>
            </div>
            {/* socials */}
            <div className="mt-6 flex gap-2">
              {socials.map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  whileHover={{ y: -3, borderColor: "var(--lime)" }}
                  className="glass rounded-xl p-2.5 transition"
                >
                  <Icon className="size-3.5" />
                </motion.a>
              ))}
            </div>
          </Reveal>

          {/* link cols */}
          {cols.map((c, ci) => (
            <Reveal key={c.title} delay={ci * 0.06}>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-5">{c.title}</div>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <motion.a
                      href="#"
                      className="group inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-[var(--lime)] transition"
                      whileHover={{ x: 3 }}
                    >
                      {l}
                      <ArrowUpRight className="size-3 opacity-0 group-hover:opacity-100 transition" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* app store row */}
        <Reveal>
          <div className="flex flex-wrap gap-3 mb-12">
            {[
              { label: "App Store", rating: "4.8 ★", sub: "100K+ ratings" },
              { label: "Play Store", rating: "4.7 ★", sub: "500K+ ratings" },
            ].map((s) => (
              <motion.a
                key={s.label}
                href="#"
                whileHover={{ y: -2 }}
                className="glass rounded-2xl px-5 py-3 flex items-center gap-4 hover:border-[var(--lime)]/30 transition"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                  <div className="font-display text-lg font-bold leading-tight">{s.rating}</div>
                  <div className="text-[10px] text-muted-foreground">{s.sub}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </Reveal>

        {/* bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row gap-4 justify-between items-center text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} X-CRED technologies pvt. ltd. all rights reserved.</div>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[var(--lime)] inline-block" />
            made with obsession · powered by the NeoPOP design language
          </div>
        </div>
      </div>
    </footer>
  );
}