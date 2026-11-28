import About from './components/About';
import Experience from './components/Experience';
import Sidebar, { type Section } from './components/Sidebar';
import Skills from './components/Skills';
import { useActiveSection, useSpotlight } from './hooks';

// To add a section: create a component with a matching id and add it here.
const sections: Section[] = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
];
const ids = sections.map((s) => s.id);

export default function App() {
  useSpotlight();
  const active = useActiveSection(ids);

  return (
    <>
      <div className="spotlight" aria-hidden />
      <div className="layout">
        <Sidebar sections={sections} active={active} />
        <main className="content">
          <About />
          <Experience />
          <Skills />
          <footer className="footer">
            <p>Built with React, TypeScript and SCSS. Layout inspired by Brittany Chiang.</p>
          </footer>
        </main>
      </div>
    </>
  );
}
