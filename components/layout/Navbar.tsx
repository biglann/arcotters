"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/data";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-sand/10" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="#home" className="flex items-center gap-2.5 font-display text-lg font-semibold text-sand">
          <span className="waypoint waypoint-glow" aria-hidden="true" />
          ArcOtters
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-sand/70 transition-colors hover:text-sand"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-sand/70 transition-colors hover:text-sand"
            aria-label="ArcOtters on X"
          >
            X
          </a>
          <a
            href={SOCIAL_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-sand/70 transition-colors hover:text-sand"
            aria-label="ArcOtters on Discord"
          >
            Discord
          </a>
          {/* Placeholder — wallet connection logic will replace this handler later. */}
          <Button size="md" disabled title="Wallet connection coming soon">
            Connect Wallet
          </Button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-full border border-sand/15 text-sand md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1">
            <span className="h-px w-4 bg-sand/80" />
            <span className="h-px w-4 bg-sand/80" />
          </div>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-sand/10 bg-ink/95 px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-sand/80"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-4 pt-2">
              <a href={SOCIAL_LINKS.x} className="text-sm text-sand/70" target="_blank" rel="noopener noreferrer">
                X
              </a>
              <a href={SOCIAL_LINKS.discord} className="text-sm text-sand/70" target="_blank" rel="noopener noreferrer">
                Discord
              </a>
            </div>
            <Button size="md" disabled className="w-full">
              Connect Wallet
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
