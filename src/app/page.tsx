import Scene from '@/components/Scene';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      <Scene />
      <div className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
