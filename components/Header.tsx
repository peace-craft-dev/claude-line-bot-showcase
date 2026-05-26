"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, MessageCircle } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="https://corporate-lp-nextjs.vercel.app/"
          className="flex items-center gap-3 group"
        >
          <ArrowLeft className="w-4 h-4 text-ink-muted group-hover:text-line-600 transition-colors" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-line-gradient flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-ink tracking-tight">
              PeaceCraft
            </span>
            <span className="text-xs text-ink-muted">/ LINE Bot</span>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <a
            href="#live-chat"
            className="text-sm text-ink-soft hover:text-line-600 transition-colors hidden sm:inline font-medium"
          >
            チャットを試す
          </a>
          <a
            href="https://corporate-lp-nextjs.vercel.app/#contact"
            className="bg-line-500 hover:bg-line-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-pop transition-colors"
          >
            ¥80,000〜 で依頼
          </a>
        </div>
      </div>
    </header>
  );
}
