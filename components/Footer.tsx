export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-2xl bg-line-gradient" />
          <span className="font-bold text-ink">PeaceCraft</span>
          <span className="text-xs text-ink-muted">
            / LINE Bot · Live Demo
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <a
            href="https://corporate-lp-nextjs.vercel.app/"
            className="text-ink-soft hover:text-line-600 transition-colors font-medium"
          >
            TOP
          </a>
          <a
            href="https://corporate-lp-nextjs.vercel.app/#showcase"
            className="text-ink-soft hover:text-line-600 transition-colors font-medium"
          >
            他の実例
          </a>
          <a
            href="https://corporate-lp-nextjs.vercel.app/#contact"
            className="text-ink-soft hover:text-line-600 transition-colors font-medium"
          >
            無料相談
          </a>
        </div>
      </div>
      <p className="text-center text-[11px] text-ink-muted mt-5">
        © 2026 PeaceCraft. Built with Next.js · React · Framer Motion · M PLUS Rounded.
      </p>
    </footer>
  );
}
