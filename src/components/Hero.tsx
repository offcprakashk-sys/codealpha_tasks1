import { Code2, Palette, Sparkles, Zap } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import { SocialIcons } from '@/components/SocialIcons';

function FloatChip({
  icon: Icon,
  className,
  delay,
}: {
  icon: typeof Code2;
  className: string;
  delay: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#151515]/90 text-flame-orange shadow-[0_0_24px_rgba(255,122,26,0.25)] backdrop-blur ${className}`}
      style={{ animation: `float 5.5s ease-in-out ${delay} infinite` }}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}

function OrbitRing() {
  return (
    <div
      aria-hidden
      className="absolute inset-[-6%] animate-spin-slow rounded-full border border-dashed border-white/[0.08]"
    >
      <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame-orange shadow-[0_0_14px_rgba(255,122,26,0.9)]" />
      <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-flame-red shadow-[0_0_14px_rgba(255,48,48,0.9)]" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:py-24">
        {/* LEFT — intro */}
        <div className="order-2 md:order-1">
          <p
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-flame-red/25 bg-flame-red/[0.07] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-flame-orange"
            style={{ animation: 'fadeUp 0.8s ease both' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Hello, I'm
          </p>

          <h1
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
            style={{ animation: 'fadeUp 0.9s ease 0.1s both' }}
          >
            {profile.firstName}{' '}
            <span className="text-gradient">{profile.lastName}.</span>
          </h1>

          <p
            className="mt-5 font-display text-lg font-medium text-paper/90 sm:text-xl"
            style={{ animation: 'fadeUp 0.9s ease 0.25s both' }}
          >
            {profile.tagline}
          </p>

          <p
            className="mt-5 max-w-lg text-[15px] leading-[1.7] text-mist"
            style={{ animation: 'fadeUp 0.9s ease 0.4s both' }}
          >
            {profile.intro}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-4"
            style={{ animation: 'fadeUp 0.9s ease 0.55s both' }}
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-flame-red to-flame-orange px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(255,48,48,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(255,122,26,0.45)]"
            >
              Explore My Work
              <Zap className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-flame-red/50 hover:bg-flame-red/[0.08]"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-9" style={{ animation: 'fadeUp 0.9s ease 0.7s both' }}>
            <SocialIcons links={socials} />
          </div>
        </div>

        {/* RIGHT — photograph */}
        <div className="relative order-1 mx-auto w-full max-w-[340px] md:order-2 md:max-w-[400px]">
          <div className="relative animate-float" style={{ animation: 'float 6s ease-in-out 0.3s infinite' }}>
            <OrbitRing />

            {/* glowing gradient frame */}
            <div className="relative rounded-[2.2rem] bg-gradient-to-br from-flame-red via-flame-orange to-flame-red p-[3px] shadow-[0_0_60px_rgba(255,48,48,0.3),0_0_120px_rgba(255,122,26,0.15)]">
              <div className="overflow-hidden rounded-[calc(2.2rem-3px)] bg-ink-soft">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            <FloatChip icon={Code2} className="-left-6 top-8" delay="0s" />
            <FloatChip icon={Palette} className="-right-5 top-1/3" delay="1.2s" />
            <FloatChip icon={Sparkles} className="-left-4 bottom-14" delay="2.1s" />
          </div>

          {/* soft ambient glow behind the portrait */}
          <div
            aria-hidden
            className="absolute inset-8 -z-10 rounded-full bg-gradient-to-br from-flame-red/25 to-flame-orange/25 blur-3xl"
          />
        </div>
      </div>
    </section>
  );
}
