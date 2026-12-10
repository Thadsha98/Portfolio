import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
];

const Navbar = ({ profile }) => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Highlight the section currently in view
    useEffect(() => {
        if (location.pathname !== '/') { setActive(''); return; }
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        navLinks.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [location.pathname]);

    const goTo = (e, id) => {
        e.preventDefault();
        setIsOpen(false);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const goHome = (e) => {
        setIsOpen(false);
        if (location.pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const name = profile?.firstName || 'Thadsha';

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
            <nav
                className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
                    scrolled ? 'border bg-[#05070d]/75 backdrop-blur-xl shadow-lg shadow-black/30' : 'border border-transparent'
                }`}
            >
                <Link to="/" onClick={goHome} className="font-mono text-sm md:text-base font-semibold text-white">
                    <span className="text-primary">&lt;</span>
                    {name}
                    <span className="text-primary"> /&gt;</span>
                </Link>

                {/* Desktop */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link, i) => (
                        <a
                            key={link.id}
                            href={`/#${link.id}`}
                            onClick={(e) => goTo(e, link.id)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                                active === link.id ? 'text-white bg-white/[0.06]' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <span className="font-mono text-xs text-primary mr-1.5">0{i + 1}.</span>
                            {link.name}
                        </a>
                    ))}
                    <a href="/#contact" onClick={(e) => goTo(e, 'contact')} className="btn-primary ml-3 !px-5 !py-2.5">
                        {profile?.hireMeText || 'Hire Me'}
                    </a>
                </div>

                {/* Mobile toggle */}
                <button
                    className="md:hidden rounded-lg border p-2 text-white"
                    onClick={() => setIsOpen((o) => !o)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border bg-[#0b0f19]/95 backdrop-blur-xl p-3"
                    >
                        {navLinks.map((link, i) => (
                            <a
                                key={link.id}
                                href={`/#${link.id}`}
                                onClick={(e) => goTo(e, link.id)}
                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-slate-300 hover:bg-white/[0.05] hover:text-white"
                            >
                                <span className="font-mono text-xs text-primary">0{i + 1}.</span>
                                {link.name}
                            </a>
                        ))}
                        <a href="/#contact" onClick={(e) => goTo(e, 'contact')} className="btn-primary mt-2 w-full">
                            {profile?.hireMeText || 'Hire Me'}
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
