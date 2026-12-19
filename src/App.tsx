import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Achievements, Certifications, Leadership } from '@/components/Sections';
import { Contact, Footer } from '@/components/ContactFooter';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="ambient-blob left-[-10%] top-[-15%] h-[480px] w-[480px] bg-flame-red"
        style={{ animation: 'ambientDrift 26s ease-in-out infinite' }}
      />
      <div
        className="ambient-blob right-[-12%] top-[30%] h-[520px] w-[520px] bg-flame-orange"
        style={{ animation: 'ambientDrift 32s ease-in-out 6s infinite reverse' }}
      />
      <div
        className="ambient-blob bottom-[-20%] left-[25%] h-[460px] w-[460px] bg-flame-red"
        style={{ animation: 'ambientDrift 38s ease-in-out 12s infinite' }}
      />
      {/* subtle grain-free vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  );
}

export default function App() {
  useScrollReveal();

  useEffect(() => {
    document.title = 'PRAKASH K — Developer & Creative Thinker';
  }, []);

  return (
    <div className="relative min-h-screen bg-ink font-body text-paper">
      <AmbientBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
