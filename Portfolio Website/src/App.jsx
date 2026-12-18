import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { readCachedData, fetchPortfolioData } from './utils/dataCache';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { motion, useScroll, useSpring } from 'framer-motion';
import AllProjects from './pages/AllProjects';
import AnimatedBackground from './components/AnimatedBackground';
import SimpleCursor from './components/SimpleCursor';
import Footer from './components/Footer';

const Home = ({ profile, skills, technologies, projects, experience, education }) => {
  return (
    <main className="relative z-10">
      <Hero profile={profile} technologies={technologies} />
      <About profile={profile} skills={skills} technologies={technologies} experience={experience} projects={projects} />
      <Experience experience={experience} education={education} />
      <Projects projects={projects} />
      <Contact profile={profile} />
    </main>
  );
};

const EMPTY_DATA = { profile: null, skills: [], technologies: [], projects: [], experience: [], education: [] };

function App() {
  // Show cached content immediately; only the very first visit waits on the loader
  const [cached] = useState(readCachedData);
  const [data, setData] = useState(() => cached || EMPTY_DATA);
  const [loading, setLoading] = useState(!cached);
  const { profile, skills, technologies, projects, experience, education } = data;
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let cancelled = false;
    fetchPortfolioData()
      .then((fresh) => { if (!cancelled) setData(fresh); })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    // Same markup as the boot screen in index.html, so the hand-off is seamless.
    // The spinner stays hidden until the theme color is known (html.theme-known).
    return (
      <div className="boot" role="status" aria-label="Loading">
        <div className="boot-spinner" />
        <div className="boot-text">Booting Portfolio<span>.</span><span>.</span><span>.</span></div>
      </div>
    );
  }

  return (
    <>
      <SimpleCursor />
      <div className="relative min-h-screen selection:bg-primary selection:text-white">
        <AnimatedBackground />

        {location.pathname === '/' && (
          <motion.div className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary origin-left z-[60]" style={{ scaleX }} />
        )}

        <Navbar profile={profile} />

        <Routes>
          <Route path="/" element={<Home profile={profile} skills={skills} technologies={technologies} projects={projects} experience={experience} education={education} />} />
          <Route path="/projects" element={<AllProjects projects={projects} profile={profile} />} />
        </Routes>

        <Footer profile={profile} />
      </div>
    </>
  );
}

export default App;
