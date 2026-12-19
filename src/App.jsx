import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Writing from './components/Writing';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import CommandPalette from './components/CommandPalette';
import BackendShowcase from './components/BackendShowcase';
import './index.css';

function MainLayout({ onOpenCommandPalette, theme, setTheme }) {
  return (
    <>
      <Header
        onOpenCommandPalette={onOpenCommandPalette}
        theme={theme}
        setTheme={setTheme}
      />
      <main id="hero" className="home-page">
        <Hero />
        <div className="home-sections">
          <About />
          <Projects />
          <Writing />
          <OpenSource />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer onOpenCommandPalette={onOpenCommandPalette} />
    </>
  );
}

export default function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Global Cmd+K keyboard shortcut handling
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <CustomCursor />
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        theme={theme}
      />
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout
                onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
                theme={theme}
                setTheme={setTheme}
              />
            }
          />
          <Route path="/backend" element={<BackendShowcase />} />
          <Route path="/opportunities" element={<Navigate to="/backend" replace />} />
        </Routes>
      </div>
      <Analytics />
    </Router>
  );
}
