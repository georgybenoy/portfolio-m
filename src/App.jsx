import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Activities from './components/Activities';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

const TRACKED_SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      revealElements.forEach((el) => revealObserver.observe(el));

      return () => revealObserver.disconnect();
    }
  }, []);

  useEffect(() => {
    const sectionElements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter(Boolean);

    if (!sectionElements.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => navObserver.observe(el));

    return () => navObserver.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Activities />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
