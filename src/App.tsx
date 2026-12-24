import { useEffect } from 'react';
import { Scenery } from '@/components/Scenery';
import { projects } from '@/content/content';
import { useCalmMode } from '@/features/calm-mode/useCalmMode';
import { useScrollToHash } from '@/hooks/useScrollToHash';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Experience } from '@/sections/Experience';
import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects/Projects';
import { Skills } from '@/sections/Skills';
import styles from './App.module.css';

/** One walk down a mountain: sky, meadow, forest, camp at night, then a lake at sunrise. */
export function App() {
  const { isCalm } = useCalmMode();
  useScrollToHash();

  // global.css switches off transitions and smooth scrolling based on this.
  useEffect(() => {
    document.documentElement.dataset.calm = isCalm ? 'on' : 'off';
  }, [isCalm]);

  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Projects projects={projects} />
        <Scenery scene="treeline" />
        <div className={styles.forest}>
          <Experience />
          <Skills />
        </div>
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
