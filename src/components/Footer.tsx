export default function Footer() {
  const links = ["Terms of Service", "Privacy Policy", "Institutional Disclaimers", "Contact Support"];

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 pt-12 pb-8 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-12 flex flex-col items-center space-y-4">
        <div className="flex flex-wrap justify-center gap-6">
          {links.map((link, index) => (
            <a
              key={index}
              className="text-slate-400 dark:text-slate-500 hover:underline font-body text-xs tracking-wide uppercase transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              href="#"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="text-slate-400 dark:text-slate-500 font-body text-xs tracking-wide uppercase text-center">
          © 2024 The Sovereign Lexicon. Digital Jurist AI. Institutional Grade Intelligence.
        </p>
      </div>
    </footer>
  );
}
