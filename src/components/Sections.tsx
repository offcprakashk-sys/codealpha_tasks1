import { CalendarDays, Image as ImageIcon, Medal, Trophy, Users } from 'lucide-react';
import { achievement, certifications, leadership } from '@/data/portfolio';
import { SectionHeading } from '@/components/About';

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Achievements" title={achievement.heading} />

        <article className="reveal relative overflow-hidden rounded-3xl border border-flame-orange/20 bg-gradient-to-br from-[#1c1208] via-[#151515] to-[#150c0c] p-7 shadow-[0_0_60px_rgba(255,122,26,0.1)] sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-flame-orange/15 blur-3xl"
          />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-flame-red to-flame-orange text-white shadow-[0_0_24px_rgba(255,122,26,0.4)]">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-flame-orange/30 bg-flame-orange/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-flame-orange">
                  4th Prize
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {achievement.title}
              </h3>

              <div className="mt-4 space-y-2.5 text-sm text-mist">
                <p className="flex items-center gap-2.5">
                  <Medal className="h-4 w-4 text-flame-orange" />
                  {achievement.eventName}
                </p>
                <p className="flex items-center gap-2.5">
                  <CalendarDays className="h-4 w-4 text-flame-orange" />
                  {achievement.year}
                </p>
                <p className="flex items-start gap-2.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-flame-orange" />
                  {achievement.details}
                </p>
              </div>
            </div>

            {/* Certificate placeholder */}
            <div className="flex items-center justify-center">
              {achievement.certificate ? (
                <img
                  src={achievement.certificate}
                  alt="Hackathon certificate"
                  className="w-full rounded-2xl border border-white/10 object-cover shadow-lg"
                />
              ) : (
                <div className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-flame-orange/30 bg-black/20 p-8 text-center">
                  <ImageIcon className="h-8 w-8 text-flame-orange/60" />
                  <p className="text-xs leading-relaxed text-mist">
                    Certificate image placeholder — add the image path in the portfolio data file
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Leadership & Creative Work" title={leadership.heading} />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal">
            <div className="card-surface glow-border rounded-2xl p-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-flame-red/15 to-flame-orange/15 text-flame-orange">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-flame-orange">
                {leadership.position}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">{leadership.club}</h3>
              <p className="mt-1.5 text-sm font-medium text-paper/80">
                Responsibility: {leadership.responsibility}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-mist">{leadership.description}</p>
            </div>
          </div>

          {/* Gallery */}
          <div className="reveal">
            {leadership.gallery.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {leadership.gallery.map((item, i) => (
                  <figure
                    key={i}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-ink-soft"
                  >
                    <img
                      src={item.src}
                      alt={item.title ?? 'Rotaract creative'}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {item.title && (
                      <figcaption className="px-3 py-2 text-xs text-mist">{item.title}</figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/12 bg-white/[0.02] p-8 text-center">
                <ImageIcon className="h-8 w-8 text-mist/50" />
                <p className="max-w-[300px] text-sm leading-relaxed text-mist">
                  {leadership.galleryCaption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading kicker="Certifications & Activities" title="Always levelling up." />

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.items.map((item, i) => (
            <article
              key={i}
              className="card-surface glow-border reveal flex gap-5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex h-full w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-black/25">
                {item.image ? (
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon className="h-6 w-6 text-mist/40" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold text-paper">{item.title}</h3>
                <p className="mt-1 text-xs text-mist">{item.detail}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-medium text-flame-orange hover:underline"
                  >
                    View credential
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
