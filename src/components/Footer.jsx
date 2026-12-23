import { motion as Motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail, Search, Sparkles } from 'lucide-react';
import TwitterXIcon from './TwitterXIcon';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/13507-IN',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/rishiraj-debnath-890322313',
    icon: Linkedin,
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/RishirajDekcda',
    icon: TwitterXIcon,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/_rishiraj_debnath_',
    icon: Instagram,
  },
  {
    name: 'Email',
    url: 'mailto:rishirajnatj@gmail.com',
    icon: Mail,
  },
];

const footerLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Writing', href: '#writing' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer({ onOpenCommandPalette }) {
  return (
    <footer className="relative overflow-x-clip bg-surface-2">
      <svg className="ridge ridge--footer" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V30C190 6 330 74 560 66S900 14 1080 26s240 46 360 22V90Z" />
      </svg>
      <div className="page-width pt-12 pb-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <a
              href="#hero"
              className="text-xl font-bold text-foreground transition-colors duration-300 hover:text-primary"
            >
              Rishiraj<span className="text-primary">.dev</span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-2">
              Full-stack web developer in Kolkata, building responsive
              interfaces and useful products.
            </p>

            {onOpenCommandPalette && (
              <button
                onClick={onOpenCommandPalette}
                className="mt-2 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1.5 text-xs text-muted hover:border-primary/40 hover:text-foreground transition-colors"
              >
                <Search size={13} className="text-primary" />
                <span>Search portfolio (⌘K)</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-foreground">
              Navigation
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-300 hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-base font-semibold text-foreground">
              Reach Out
            </h4>
            <a
              href="mailto:rishirajnatj@gmail.com"
              className="block text-sm font-medium text-muted transition-colors duration-300 hover:text-primary"
            >
              rishirajnatj@gmail.com
            </a>
            <a
              href="/resume.html"
              className="block text-sm font-medium text-muted transition-colors duration-300 hover:text-primary"
            >
              View résumé
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium text-muted transition-colors duration-300 hover:text-primary"
            >
              Download résumé PDF
            </a>
            <p className="text-sm text-muted-2">Kolkata, West Bengal, India</p>
          </div>
        </div>

        <div className="mt-10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-2">
              © {new Date().getFullYear()} Rishiraj Debnath. Crafted with React & Tailwind.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const IconComponent = link.icon;

                return (
                  <Motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all duration-300 hover:border-primary/40 hover:text-primary hover:-translate-y-1"
                    whileHover={{ y: -2 }}
                  >
                    <IconComponent size={16} />
                  </Motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="footer-signoff-frame page-width" aria-hidden="true">
        <p className="footer-signoff">Rishiraj Debnath</p>
      </div>
    </footer>
  );
}
