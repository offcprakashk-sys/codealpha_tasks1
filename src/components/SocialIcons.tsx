import type { SocialLink } from '@/data/portfolio';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  mail: Mail,
};

export function SocialIcons({ links, size = 'md' }: { links: SocialLink[]; size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const icon = size === 'lg' ? 'h-5 w-5' : 'h-[18px] w-[18px]';

  return (
    <ul className="flex items-center gap-3">
      {links.map(({ label, href, icon: name }) => {
        const Icon = iconMap[name];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`${box} group relative flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-mist transition-all duration-300 hover:-translate-y-1 hover:border-flame-red/60 hover:bg-flame-red/10 hover:text-white hover:shadow-[0_0_20px_rgba(255,48,48,0.35)]`}
            >
              <Icon className={`${icon} transition-transform duration-300 group-hover:scale-110`} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
