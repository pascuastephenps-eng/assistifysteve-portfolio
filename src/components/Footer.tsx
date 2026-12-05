import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="w-full bg-[var(--surface)] border-t border-[var(--border)] transition-colors duration-200">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-6 py-8 gap-6">
        <div className="text-center md:text-left space-y-1.5">
          <div className="flex justify-center md:justify-start">
            <Wordmark className="h-7 w-auto" />
          </div>
          <p className="text-sm text-[var(--muted-text)]">
            Simplify. Organize. Automate. Assistified.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#about"
            className="text-sm font-medium text-[var(--muted-text)] hover:text-[var(--text)] transition-colors duration-150"
          >
            About
          </a>
          <a
            href="#services"
            className="text-sm font-medium text-[var(--muted-text)] hover:text-[var(--text)] transition-colors duration-150"
          >
            Services
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-[var(--muted-text)] hover:text-[var(--text)] transition-colors duration-150"
          >
            Contact
          </a>
          <a
            href="https://webvi.be"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline"
          >
            webvi.be
          </a>
          <a
            href="https://assistifysteve.webvi.be"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#476B98] dark:text-[#8EB2DF] hover:underline"
          >
            assistifysteve.webvi.be
          </a>
        </nav>

        <p className="text-sm text-[var(--muted-text)]">
          © 2025 AssistifySteve. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
