import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import TechIcon from '../components/TechIcon';

const techName = (t) => (typeof t === 'string' ? t : t?.name);

const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    const tech = (project.technologies || []).map(techName).filter(Boolean);

    return (
        <motion.div
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={project.name}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border bg-[#0b0f19]"
            >
                {project.imageURL && (
                    <img src={project.imageURL} alt={project.name} className="aspect-video w-full object-cover border-b" />
                )}
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-lg border bg-black/50 p-2 text-white backdrop-blur hover:text-primary"
                >
                    <X size={18} />
                </button>

                <div className="p-6 md:p-8">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">{project.name}</h2>
                    {project.description && (
                        <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-300">{project.description}</p>
                    )}
                    {tech.length > 0 && (
                        <>
                            <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Built with</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {tech.map((t) => (
                                    <span key={t} className="chip">
                                        <TechIcon name={t} size={14} /> {t}
                                    </span>
                                ))}
                            </div>
                        </>
                    )}
                    {project.url && (
                        <a href={project.url} target="_blank" rel="noreferrer" className="btn-primary mt-8">
                            Visit project <ArrowUpRight size={16} />
                        </a>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

const AllProjects = ({ projects = [] }) => {
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('All');

    useEffect(() => { window.scrollTo(0, 0); }, []);

    // Most-used technologies become filter tabs
    const filters = useMemo(() => {
        const counts = {};
        projects.forEach((p) => (p.technologies || []).map(techName).filter(Boolean).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
        return ['All', ...Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([t]) => t)];
    }, [projects]);

    const visible = filter === 'All'
        ? projects
        : projects.filter((p) => (p.technologies || []).map(techName).includes(filter));

    return (
        <main className="relative z-10 pt-32 pb-24">
            <div className="container-site">
                <Link to="/" className="group inline-flex items-center gap-2 font-mono text-sm text-primary">
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    Back home
                </Link>

                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white">
                            Project <span className="text-gradient">archive</span>
                        </h1>
                        <p className="mt-4 max-w-2xl text-base md:text-lg text-slate-400">
                            Everything I've built — click a card for the full story.
                        </p>
                    </div>
                    <div className="card px-5 py-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500">Total</p>
                        <p className="font-display text-2xl font-bold text-white">{projects.length}</p>
                    </div>
                </div>

                {filters.length > 2 && (
                    <div className="mt-10 flex flex-wrap gap-2">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                                    filter === f ? 'border-primary/60 bg-primary/10 text-white' : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                )}

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
                    ))}
                </div>

                {visible.length === 0 && (
                    <p className="mt-16 text-center text-slate-500">No projects yet.</p>
                )}
            </div>

            <AnimatePresence>
                {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
            </AnimatePresence>
        </main>
    );
};

export default AllProjects;
