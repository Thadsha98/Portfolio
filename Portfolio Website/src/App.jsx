import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from './services/firebase';
import { ThemeProvider } from './context/ThemeContext';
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

const Home = ({ profile, skills, technologies, projects, experience, education }) => {
  return (
    <div className="relative z-10">
      <Hero profile={profile} />
      <div className="max-w-7xl mx-auto px-6 space-y-32 pb-32">
        <About profile={profile} skills={skills} technologies={technologies} />
        <Experience experience={experience} education={education} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </div>
    </div>
  );
};

function App() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const profileSnap = await getDoc(doc(db, 'profile', 'main'));
        if (profileSnap.exists()) {
          setProfile(profileSnap.data());
        } else {
          const pCol = await getDocs(collection(db, 'profile'));
          if (!pCol.empty) setProfile(pCol.docs[0].data());
        }

        const sSnap = await getDocs(collection(db, 'skills'));
        setSkills(sSnap.docs.map(d => ({ id: d.id, ...d.data() })));

        const tSnap = await getDocs(collection(db, 'technologies'));
        setTechnologies(tSnap.docs.map(d => ({ id: d.id, ...d.data() })));

        const pSnap = await getDocs(collection(db, 'projects'));
        setProjects(pSnap.docs.map(d => ({ id: d.id, ...d.data() })));

        // Current entries first, then newest start date first
        const byDate = (a, b) => {
          if (!!a.current !== !!b.current) return a.current ? -1 : 1;
          return (b.startDate || '').localeCompare(a.startDate || '');
        };

        const eSnap = await getDocs(collection(db, 'experience'));
        setExperience(eSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort(byDate));

        const edSnap = await getDocs(collection(db, 'education'));
        setEducation(edSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort(byDate));

      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 min-h-screen bg-[#0f172a]">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
        <div className="flex items-end text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-slate-400">
          <span>Booting Portfolio</span>
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              className="text-primary"
            >
              .
            </motion.span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <SimpleCursor />
      <div className="relative min-h-screen selection:bg-primary selection:text-white">
        {/* Enhanced Animated Background */}
        <AnimatedBackground />

        {location.pathname === '/' && (
          <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary origin-left z-[60]" style={{ scaleX }} />
        )}

        <Navbar profile={profile} />

        <Routes>
          <Route path="/" element={<Home profile={profile} skills={skills} technologies={technologies} projects={projects} experience={experience} education={education} />} />
          <Route path="/projects" element={<AllProjects projects={projects} profile={profile} />} />
        </Routes>

        <footer className="py-12 md:py-16 text-center mt-0">
          <p className="text-muted text-sm tracking-widest uppercase font-bold">
            &copy; {new Date().getFullYear()} {profile?.firstName} {profile?.lastName}. {profile?.footerText || 'Crafted with Engineering Precision.'}
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
