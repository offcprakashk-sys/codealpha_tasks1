import { Award, ExternalLink, Github, Lightbulb, Target, UserRound } from 'lucide-react';
import { featuredProject, moreProjects, type Project } from '@/data/portfolio';
import { SectionHeading } from '@/components/About';

function LinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-flame-orange/50 hover:bg-flame-orange/[0.08]"
    >
      {children}
    </a>
  );
}

function PlaceholderNote({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 px-4 py-2 text-xs text-mist">
      {label} — link coming soon
    </span>
  );
}

function ProjectLinks({ github, live }: { github: string; live: string }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {github ? (
        <LinkButton href={github}>
          <Github className="h-3.5 w-3.5" /> View Repository
        </LinkButton>
      ) : (
        <PlaceholderNote label="GitHub repository" />
      )}
      {live ? (
        <LinkButton href={live}>
          <ExternalLink className="h-3.5 w-3.5" /> Live Demo
        </LinkButton>
      ) : (
        <PlaceholderNote label="Live demo" />
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Projects" title="Ideas Into Impact." />

        {/* Featured project */}
        <article className="card-surface glow-border reveal overflow-hidden rounded-3xl transition-all duration-300 hover:shadow-[0_20px_60px_rgba(255,48,48,0.14)]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            {/* Screenshot side */}
            <div className="relative min-h-[260px] border-b border-white/[0.06] bg-gradient-to-br from-[#1a1210] via-[#151515] to-[#120c0a] lg:border-b-0 lg:border-r">
              {featuredProject.screenshot ? (
                <img
                  src={featuredProject.screenshot}
                  alt={`${featuredProject.title} screenshot`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-flame-orange/40 text-flame-orange">
                    <Lightbulb className="h-6 w-6" />
                  </div>
                  <p className="max-w-[240px] text-xs leading-relaxed text-mist">
                    Project screenshot — add the image path in the portfolio data file
                  </p>
                </div>
              )}
              <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-flame-red to-flame-orange px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                Featured
              </span>
            </div>

            {/* Details side */}
            <div className="p-7 sm:p-9">
              <h3 className="font-display text-2xl font-bold tracking-tight">
                {featuredProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{featuredProject.description}</p>

              <div className="mt-6 space-y-5">
                <div className="flex gap-3.5">
                  <Target className="mt-0.5 h-5 w-5 shrink-0 text-flame-red" />
                  <div>
                    <h4 className="text-sm font-semibold text-paper">Problem</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-mist">{featuredProject.problem}</p>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <Lightbulb className="h-5 w-5 shrink-0 text-flame-orange" />
                  <div>
                    <h4 className="text-sm font-semibold text-paper">Solution</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-mist">{featuredProject.solution}</p>
                  </div>
                </div>
                <div className="flex gap-3.5">
                  <UserRound className="h-5 w-5 shrink-0 text-flame-red" />
                  <div>
                    <h4 className="text-sm font-semibold text-paper">My Contribution</h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-mist">{featuredProject.contribution}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-paper/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ProjectLinks github={featuredProject.github} live={featuredProject.live} />
            </div>
          </div>
        </article>

        {/* More projects */}
        {moreProjects.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {moreProjects.map((p: Project) => (
              <article
                key={p.title}
                className="card-surface glow-border reveal rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(255,122,26,0.12)]"
              >
                <h3 className="font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-paper/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5">
                  <ProjectLinks github={p.github} live={p.live} />
                </div>
              </article>
            ))}
          </div>
        )}

        {moreProjects.length === 0 && (
          <div className="reveal mt-10 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-white/12 px-6 py-8 text-center">
            <Award className="h-4 w-4 text-mist" />
            <p className="text-sm text-mist">
              More projects will be added here soon — the section grows automatically.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
