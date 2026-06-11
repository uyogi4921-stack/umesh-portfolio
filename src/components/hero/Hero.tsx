import { motion } from 'framer-motion';
import { Globe, Mail, Phone } from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../ui/BrandIcons';
import type { Profile, SocialLinks } from '../../types/portfolio';

interface SocialPill {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const PILL_ICON_CLASS = 'h-4 w-4';

function buildSocialPills(social: SocialLinks): SocialPill[] {
  const pills: SocialPill[] = [
    { label: 'GitHub', href: social.github, icon: <GithubIcon className={PILL_ICON_CLASS} /> },
    { label: 'LinkedIn', href: social.linkedin, icon: <LinkedinIcon className={PILL_ICON_CLASS} /> },
    { label: 'Instagram', href: social.instagram, icon: <InstagramIcon className={PILL_ICON_CLASS} /> },
    {
      label: 'Email',
      href: social.email ? `mailto:${social.email}` : '',
      icon: <Mail className={PILL_ICON_CLASS} />,
    },
    {
      label: 'Phone',
      href: social.phone ? `tel:${social.phone.replace(/\s+/g, '')}` : '',
      icon: <Phone className={PILL_ICON_CLASS} />,
    },
    { label: 'Website', href: social.website, icon: <Globe className={PILL_ICON_CLASS} /> },
  ];

  // Pills with no URL are hidden entirely — never render broken links.
  return pills.filter((pill) => pill.href !== '');
}

/* Full-bleed hero media: the avatar image when provided, otherwise the
   looping avatar video. Covers the entire first screen. */
function HeroMedia({ profile }: { profile: Profile }) {
  const mediaClass = 'hero-portrait absolute inset-0 h-full w-full object-cover';

  if (profile.avatarImage !== '') {
    return (
      <img
        src={profile.avatarImage}
        alt={profile.name}
        width={1254}
        height={1254}
        loading="eager"
        className={mediaClass}
      />
    );
  }

  return (
    <video
      src={profile.avatarVideo}
      poster="/hero-avatar-poster.svg"
      autoPlay
      muted
      loop
      playsInline
      className={mediaClass}
    />
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const { profile } = usePortfolio();
  const socialPills = buildSocialPills(profile.social);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* Avatar — covers the whole screen, blended into #0C0C0C by the vignette */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <HeroMedia profile={profile} />
        <div className="hero-vignette absolute inset-0" />
      </motion.div>

      {/* Headline + kicker + tagline + socials, anchored to the lower part */}
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.12, delayChildren: 0.3 }}
        className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-end gap-6 px-5 pb-14 pt-[52svh] text-center"
      >
        <motion.h1
          id="hero-heading"
          variants={fadeUp}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="hero-heading w-full select-none overflow-hidden text-center"
        >
          Hi, I&apos;m {profile.shortName}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium uppercase tracking-[0.35em] text-neutral-400"
        >
          {profile.role}
        </motion.p>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.ul
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {socialPills.map((pill) => (
            <li key={pill.label}>
              <a
                href={pill.href}
                target={pill.href.startsWith('http') ? '_blank' : undefined}
                rel={pill.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-medium tracking-wide text-neutral-200 backdrop-blur-sm transition-colors duration-200 hover:border-white/40 hover:text-white"
              >
                {pill.icon}
                {pill.label}
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
