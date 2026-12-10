import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Quote } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TechIcon from './TechIcon';

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5, delay },
});

// Whole years since the earliest experience start date ("YYYY-MM")
const yearsOfExperience = (experience = []) => {
    const starts = experience.map((e) => e.startDate).filter(Boolean).sort();
    if (!starts.length) return 0;
    const [y, m] = starts[0].split('-').map(Number);
    const months = (new Date().getFullYear() - y) * 12 + (new Date().getMonth() + 1 - (m || 1));
    return Math.max(0, Math.floor(months / 12));
};

const STAT_COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' };

const About = ({ profile, skills = [], technologies = [], experience = [], projects = [] }) => {
    const firstName = profile?.firstName || 'Thadsha';
    const years = yearsOfExperience(experience);
    const [tab, setTab] = useState("stack");
    const tabs = [
        technologies.length > 0 && { id: "stack", label: "Tech Stack", items: technologies },
        skills.length > 0 && { id: "expertise", label: "Expertise", items: skills },
    ].filter(Boolean);
    const activeTab = tabs.some((t) => t.id === tab) ? tab : tabs[0]?.id;

    const stats = [
        years > 0 && { value: `${years}+`, label: years === 1 ? 'Year experience' : 'Years experience' },
        projects.length > 0 && { value: projects.length, label: 'Projects built' },
        technologies.length > 0 && { value: technologies.length, label: 'Technologies' },
    ].filter(Boolean);

    return (
        <section id="about" className="section">
            <div className="container-site">
                <SectionHeading index="01" label="About" title={<>Get to know <span className="text-gradient">me</span></>} />

                <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
                    {/* Photo */}
                    <motion.div {...reveal(0)} className="card overflow-hidden md:col-span-3 lg:col-span-4 lg:row-span-2">
                        <div className="relative h-full min-h-[360px]">
                            <img
                                src={profile?.photoURL || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop'}
                                alt={firstName}
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-5">
                                <p className="font-display text-lg font-semibold text-white">{firstName} {profile?.lastName}</p>
                                <p className="text-sm text-primary">{profile?.aboutTag || profile?.position || 'Software Engineer'}</p>
                                {profile?.address && (
                                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300">
                                        <MapPin size={12} /> {profile.address}
                                    </p>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Bio */}
                    <motion.div {...reveal(0.05)} className="card p-6 md:p-8 md:col-span-3 lg:col-span-8">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Bio</p>
                        <p className="mt-4 text-base md:text-lg leading-relaxed text-slate-300 whitespace-pre-line">
                            {profile?.about || `I'm ${firstName}, a software engineer who enjoys building reliable backends and fast, polished frontends.`}
                        </p>
                        <div className="mt-6 flex gap-3 border-l-2 border-primary/60 pl-4">
                            <Quote size={16} className="mt-1 shrink-0 text-primary" />
                            <p className="italic text-slate-400">
                                {profile?.aboutQuote || "Technology is most powerful when it's invisible."}
                            </p>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    {stats.length > 0 && (
                        <div className={`grid gap-3 sm:gap-5 md:col-span-6 lg:col-span-8 ${STAT_COLS[stats.length]}`}>
                            {stats.map((s, i) => (
                                <motion.div key={s.label} {...reveal(0.1 + i * 0.05)} className="card p-4 sm:p-6 flex flex-col justify-between">
                                    <span className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gradient">{s.value}</span>
                                    <span className="mt-2 text-xs sm:text-sm text-slate-400">{s.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Skills: one compact card, tabbed between tech stack and expertise */}
                {(technologies.length > 0 || skills.length > 0) && (
                    <motion.div {...reveal(0)} className="card mt-5 p-6 md:p-8">
                        <div className="flex flex-wrap gap-2" role="tablist">
                            {tabs.map((t) => (
                                <button
                                    key={t.id}
                                    role="tab"
                                    aria-selected={activeTab === t.id}
                                    onClick={() => setTab(t.id)}
                                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                                        activeTab === t.id ? "bg-primary/15 text-white" : "text-slate-400 hover:text-white"
                                    }`}
                                >
                                    {t.label}
                                    <span className="ml-2 font-mono text-[11px] text-slate-500">{t.items.length}</span>
                                </button>
                            ))}
                        </div>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {(tabs.find((t) => t.id === activeTab)?.items || []).map((item) => (
                                <span key={item.id || item.name} className="chip transition-colors hover:border-primary/50 hover:text-white">
                                    {activeTab === "stack" && <TechIcon name={item.name} size={14} />}
                                    {item.name}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default About;
