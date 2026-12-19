import { skillGroups } from '@/data/portfolio';
import { SectionHeading } from '@/components/About';
import {
  Code2,
  Database,
  GitBranch,
  Github,
  Globe,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

const skillIcons: Record<string, LucideIcon> = {
  python: Code2,
  java: Code2,
  html: Globe,
  css: Globe,
  javascript: Code2,
  database: Database,
  git: GitBranch,
  github: Github,
};

const groupIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  'Web Development': Globe,
  Database: Database,
  Tools: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Technical Skills" title="Tools of the Trade." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, gi) => {
            const GroupIcon = groupIcons[group.label] ?? Wrench;
            return (
              <div
                key={group.label}
                className="card-surface glow-border reveal rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(255,48,48,0.12)]"
                style={{ transitionDelay: `${gi * 80}ms` }}
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-flame-red/15 to-flame-orange/15 text-flame-orange">
                  <GroupIcon className="h-5 w-5" />
                </div>
                <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-paper/90">
                  {group.label}
                </h3>
                <ul className="space-y-3">
                  {group.skills.map(({ name, icon }) => {
                    const Icon = skillIcons[icon] ?? Code2;
                    return (
                      <li
                        key={name}
                        className="group flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2.5 transition-colors duration-300 hover:border-flame-red/40 hover:bg-flame-red/[0.06]"
                      >
                        <Icon className="h-4 w-4 text-mist transition-colors group-hover:text-flame-orange" />
                        <span className="text-sm text-paper/85">{name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
