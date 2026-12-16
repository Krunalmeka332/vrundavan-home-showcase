import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

/** Shared shell for standalone pages: header, titled banner (h1 + breadcrumb), content, footer. */
export function InfoPage({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  useReveal();
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header home={false} />
      <main>
        <section className="bg-[var(--sand)]">
          <div className="mx-auto max-w-[1280px] px-6 py-12 lg:py-16">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                <li>
                  <Link to="/" className="transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-navy">
                  {title}
                </li>
              </ol>
            </nav>
            <p className="eyebrow mt-8">{eyebrow}</p>
            <h1 className="mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1] tracking-[-0.015em] text-navy">
              {title}
            </h1>
          </div>
        </section>
        {children}
      </main>
      <Footer />
      <Toaster />
      <WhatsAppButton />
    </div>
  );
}
