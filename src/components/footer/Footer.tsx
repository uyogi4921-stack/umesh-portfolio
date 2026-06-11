import { useState } from 'react';
import { Check, Copy, Globe, Mail, Phone } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../ui/BrandIcons';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const COPY_FEEDBACK_MS = 2000;

function CopyEmailButton({ email }: { email: string }) {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), COPY_FEEDBACK_MS);
    } catch {
      // Clipboard access denied — the mailto link next to it still works.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={hasCopied ? 'Email copied' : 'Copy email address'}
      className="rounded-md border border-line p-1.5 text-muted transition-colors hover:border-neutral-500 hover:text-white"
    >
      {hasCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}

export function Footer() {
  const { profile } = usePortfolio();
  const { social } = profile;

  const socialLinks = [
    { label: 'GitHub', href: social.github, icon: <GithubIcon className="h-4 w-4" /> },
    { label: 'LinkedIn', href: social.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
    { label: 'Instagram', href: social.instagram, icon: <InstagramIcon className="h-4 w-4" /> },
    { label: 'Website', href: social.website, icon: <Globe className="h-4 w-4" /> },
  ].filter((link) => link.href !== '');

  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="chrome-text text-3xl font-semibold">{profile.name}</p>
          <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-neutral-400">
            {profile.specialization}
          </p>
          <p className="mt-2 text-sm text-muted">{profile.location}</p>
        </div>

        {/* Navigate */}
        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-muted">Navigate</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Reach out */}
        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-muted">Reach out</h2>
          <ul className="mt-5 space-y-3">
            {social.email !== '' && (
              <li className="flex items-center gap-2">
                <a
                  href={`mailto:${social.email}`}
                  className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-muted" />
                  {social.email}
                </a>
                <CopyEmailButton email={social.email} />
              </li>
            )}
            {social.phone !== '' && (
              <li>
                <a
                  href={`tel:${social.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-muted" />
                  {social.phone}
                </a>
              </li>
            )}
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  <span className="text-muted">{link.icon}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Built with Claude</p>
        </div>
      </div>
    </footer>
  );
}
