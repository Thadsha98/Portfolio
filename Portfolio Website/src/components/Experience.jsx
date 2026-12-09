import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Award } from 'lucide-react';
import TechIcon from './TechIcon';

const formatMonth = (value) => {
    if (!value) return '';
    const [y, m] = value.split('-');
    return new Date(Number(y), Number(m) - 1).toLocaleString('en-US', { month: 'short', year: 'numeric' });
};

const DateRange = ({ item }) => (
    <div className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
        {formatMonth(item.startDate)} — {item.current ? <span className="text-primary">Present</span> : formatMonth(item.endDate)}
    </div>
);

const Description = ({ text }) =>
    text ? (
        <div className="mt-4 space-y-1.5 text-slate-400 text-sm md:text-base leading-relaxed">
            {text.split('\n').filter(l => l.trim()).map((line, i) => <p key={i}>{line}</p>)}
        </div>
    ) : null;

const ExperienceCard = ({ item }) => (
    <>
        <DateRange item={item} />
        <h4 className="mt-2 text-lg md:text-xl font-black text-white font-outfit tracking-tight group-hover:text-primary transition-colors duration-300">
            {item.role}
        </h4>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm">
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <Briefcase size={14} /> {item.company}
            </span>
            {item.employmentType && <span className="text-slate-500">· {item.employmentType}</span>}
            {item.location && (
                <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin size={13} /> {item.location}
                </span>
            )}
        </div>
        <Description text={item.description} />
        {item.tech?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
                {item.tech.map(t => (
                    <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1 glass rounded-full text-[11px] md:text-xs font-semibold text-white/70">
                        <TechIcon name={t} size={13} />
                        {t}
                    </span>
                ))}
            </div>
        )}
    </>
);

const EducationCard = ({ item }) => (
    <>
        <DateRange item={item} />
        <h4 className="mt-2 text-lg md:text-xl font-black text-white font-outfit tracking-tight group-hover:text-primary transition-colors duration-300">
            {item.degree}
        </h4>
        {item.field && <div className="text-sm md:text-base text-white/70 font-semibold mt-0.5">{item.field}</div>}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm">
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <GraduationCap size={15} /> {item.institution}
            </span>
            {item.location && (
                <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin size={13} /> {item.location}
                </span>
            )}
        </div>
        {item.grade && (
            <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 glass rounded-full text-[11px] md:text-xs font-semibold text-white/70">
                <Award size={13} className="text-primary" /> {item.grade}
            </div>
        )}
        <Description text={item.description} />
    </>
);

const Timeline = ({ title, icon: Icon, items, renderItem }) => (
    <div className="min-w-0">
        <h3 className="flex items-center gap-3 mb-8 text-xl md:text-2xl font-black text-white font-outfit tracking-tight">
            <span className="w-10 h-10 glass rounded-2xl flex items-center justify-center text-primary">
                <Icon size={18} />
            </span>
            {title}
        </h3>

        <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent" />

            <div className="space-y-6 md:space-y-8">
                {items.map((item, idx) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ delay: Math.min(idx * 0.1, 0.4) }}
                        className="relative pl-10"
                    >
                        {/* Timeline dot */}
                        <div className="absolute left-3 top-7 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_currentColor] text-primary">
                            {item.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping" />}
                        </div>

                        <div className="group glass rounded-3xl p-6 md:p-7 border-0 transition-all duration-300 hover:bg-white/[0.06]">
                            {renderItem(item)}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const Experience = ({ experience = [], education = [] }) => {
    const hasExperience = experience.length > 0;
    const hasEducation = education.length > 0;
    if (!hasExperience && !hasEducation) return null;

    const both = hasExperience && hasEducation;

    return (
        <section id="experience" className="relative px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12 md:mb-16"
            >
                <div className="inline-block px-3 md:px-4 py-1 md:py-1.5 glass rounded-full mb-6 md:mb-8 border-0">
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-primary">Career Path</span>
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white font-outfit tracking-tighter leading-none">
                    {both ? <>Experience <span className="text-gradient">&amp; Education</span></>
                        : hasExperience ? <>Work <span className="text-gradient">Experience</span></>
                            : <>My <span className="text-gradient">Education</span></>}
                </h2>
            </motion.div>

            <div className={`grid grid-cols-1 gap-14 lg:gap-12 ${both ? 'lg:grid-cols-2' : ''}`}>
                {hasExperience && (
                    <Timeline title="Work Experience" icon={Briefcase} items={experience} renderItem={item => <ExperienceCard item={item} />} />
                )}
                {hasEducation && (
                    <Timeline title="Education" icon={GraduationCap} items={education} renderItem={item => <EducationCard item={item} />} />
                )}
            </div>
        </section>
    );
};

export default Experience;
