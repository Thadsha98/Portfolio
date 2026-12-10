import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';
import TechIcon from './TechIcon';

const formatMonth = (value) => {
    if (!value) return '';
    const [y, m] = value.split('-');
    return new Date(Number(y), Number(m) - 1).toLocaleString('en-US', { month: 'short', year: 'numeric' });
};

const DateRange = ({ item }) => (
    <span className="shrink-0 font-mono text-xs text-slate-500">
        {formatMonth(item.startDate)} — {item.current ? <span className="text-primary">Present</span> : formatMonth(item.endDate)}
    </span>
);

const Description = ({ text }) =>
    text ? (
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400">
            {text.split('\n').filter((l) => l.trim()).map((line, i) => (
                <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                    <span>{line.replace(/^[-•*]\s*/, '')}</span>
                </li>
            ))}
        </ul>
    ) : null;

const Meta = ({ icon: Icon, children }) => (
    <span className="inline-flex items-center gap-1.5">
        <Icon size={13} /> {children}
    </span>
);

const ExperienceCard = ({ item }) => (
    <>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <h4 className="font-display text-lg font-semibold text-white">{item.role}</h4>
            <DateRange item={item} />
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
            <span className="font-medium text-primary">{item.company}</span>
            {item.employmentType && <span>{item.employmentType}</span>}
            {item.location && <Meta icon={MapPin}>{item.location}</Meta>}
        </div>
        <Description text={item.description} />
        {item.tech?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
                {item.tech.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-300">
                        <TechIcon name={t} size={12} />
                        {t}
                    </span>
                ))}
            </div>
        )}
    </>
);

const EducationCard = ({ item }) => (
    <>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <h4 className="font-display text-lg font-semibold text-white">{item.degree}</h4>
            <DateRange item={item} />
        </div>
        {item.field && <p className="mt-1 text-sm text-slate-300">{item.field}</p>}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
            <span className="font-medium text-primary">{item.institution}</span>
            {item.location && <Meta icon={MapPin}>{item.location}</Meta>}
        </div>
        {item.grade && (
            <span className="chip mt-4">
                <Award size={13} className="text-primary" /> {item.grade}
            </span>
        )}
        <Description text={item.description} />
    </>
);

const Timeline = ({ title, icon: Icon, items, renderItem }) => (
    <div className="min-w-0">
        <h3 className="mb-6 flex items-center gap-3 font-display text-xl font-semibold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border bg-primary/10 text-primary">
                <Icon size={18} />
            </span>
            {title}
        </h3>

        <ol className="relative space-y-5 border-l border-white/10 ml-5">
            {items.map((item, idx) => (
                <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.3) }}
                    className="relative pl-8"
                >
                    <span className="absolute -left-[7px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-[var(--background)]">
                        {item.current && <span className="absolute h-full w-full animate-ping rounded-full bg-primary/60" />}
                    </span>
                    <div className="card card-hover p-5 md:p-6">{renderItem(item)}</div>
                </motion.li>
            ))}
        </ol>
    </div>
);

const Experience = ({ experience = [], education = [] }) => {
    const hasExperience = experience.length > 0;
    const hasEducation = education.length > 0;
    if (!hasExperience && !hasEducation) return null;

    const both = hasExperience && hasEducation;
    const title = both ? <>Experience &amp; <span className="text-gradient">Education</span></>
        : hasExperience ? <>Where I've <span className="text-gradient">worked</span></>
            : <>My <span className="text-gradient">education</span></>;

    return (
        <section id="experience" className="section">
            <div className="container-site">
                <SectionHeading index="02" label="Journey" title={title} />

                <div className={`grid grid-cols-1 gap-14 ${both ? 'lg:grid-cols-2 lg:gap-10' : 'max-w-3xl'}`}>
                    {hasExperience && (
                        <Timeline title="Work Experience" icon={Briefcase} items={experience} renderItem={(item) => <ExperienceCard item={item} />} />
                    )}
                    {hasEducation && (
                        <Timeline title="Education" icon={GraduationCap} items={education} renderItem={(item) => <EducationCard item={item} />} />
                    )}
                </div>
            </div>
        </section>
    );
};

export default Experience;
