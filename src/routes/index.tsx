import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/sections/Hero";
import { Trust } from "@/components/site/sections/Trust";
import { Features } from "@/components/site/sections/Features";
import { Stats } from "@/components/site/sections/Stats";
import { Testimonials } from "@/components/site/sections/Testimonials";
import { Security } from "@/components/site/sections/Security";
import { CtaBand } from "@/components/site/sections/CtaBand";
import { Footer } from "@/components/site/sections/Footer";
import { MouseTrail } from "@/components/site/MouseTrail";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "X-CRED — a members-only fintech club" },
      { name: "description", content: "Pay credit card bills, earn premium rewards, and track your credit score in a club built for India's most trustworthy." },
      { property: "og:title", content: "X-CRED — a members-only fintech club" },
      { property: "og:description", content: "Pay credit card bills, earn premium rewards, and track your credit score in a club built for India's most trustworthy." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <MouseTrail />
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Features />
        <Stats />
        <Testimonials />
        <Security />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}