import { useEffect, useState } from "react";
import { NeoButton } from "./NeoButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "py-3" : "py-5"}`}>
      <div className={`mx-auto max-w-7xl px-4 md:px-8 transition-all`}>
        <div className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all ${scrolled ? "glass" : ""}`}>
          <a href="#" className="font-display text-xl font-bold tracking-tight">
            X-CRED<span className="text-[var(--lime)]">.</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#trust" className="hover:text-foreground transition">Members</a>
            <a href="#security" className="hover:text-foreground transition">Security</a>
            <a href="#stats" className="hover:text-foreground transition">Ratings</a>
          </nav>
          <NeoButton className="!py-2.5 !px-4 text-xs">Get the app</NeoButton>
        </div>
      </div>
    </header>
  );
}
