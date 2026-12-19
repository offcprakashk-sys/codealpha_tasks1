import { GraduationCap } from 'lucide-react';
import { about, profile } from '@/data/portfolio';

export function SectionHeading({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <div className="reveal mb-12">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-flame-orange">
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-flame-red to-flame-orange" />
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="About Me" title={about.heading} />

        <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr]">
          <div className="reveal space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-[1.8] text-mist">
                {p}
              </p>
            ))}
          </div>

          <aside className="reveal">
            <div className="card-surface glow-border rounded-2xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-flame-red/10 text-flame-red">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold">Currently at</h3>
              <p className="mt-1 text-sm text-mist">{profile.college}</p>
              <div className="my-5 h-px bg-white/[0.07]" />
              <h3 className="font-display text-base font-semibold">Focus areas</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  'Computer Science',
                  'Programming',
                  'Web Development',
                  'Technology',
                  'Creative Problem-Solving',
                  'Learning New Tech',
                ].map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-paper/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
