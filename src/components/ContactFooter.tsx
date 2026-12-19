import { ArrowUp, Mail } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import { SocialIcons } from '@/components/SocialIcons';

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3a0d0d] via-[#2a0f08] to-[#3d1e05] p-8 text-center sm:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-flame-red/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-flame-orange/25 blur-3xl"
          />

          <div className="relative">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-orange-200/80">
              Contact
            </p>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Let's Build Something Meaningful.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-orange-100/80 sm:text-[15px]">
              Have an idea, a project, or an opportunity? I would love to hear about it — my inbox is
              always open.
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3 text-sm font-bold text-[#3a0d0d] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
            </div>

            <div className="mt-9 flex justify-center">
              <div className="rounded-2xl border border-white/15 bg-black/20 px-5 py-3.5 backdrop-blur">
                <SocialIcons links={socials} size="lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-flame-red to-flame-orange font-display text-sm font-bold text-white">
            PK
          </span>
          <div>
            <p className="font-display text-sm font-semibold">PRAKASH K.</p>
            <p className="text-xs text-mist">{profile.title}</p>
          </div>
        </div>

        <SocialIcons links={socials} />

        <p className="text-xs text-mist">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-flame-red/60 hover:text-white hover:shadow-[0_0_18px_rgba(255,48,48,0.35)]"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
