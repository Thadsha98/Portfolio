import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import SocialLinks from './SocialLinks';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

// Editor-style card on the right of the hero
const CodeCard = ({ profile, technologies }) => {
    const name = `${profile?.firstName || 'Thadsha'} ${profile?.lastName || ''}`.trim();
    const stack = (technologies || []).slice(0, 4).map((t) => t.name).filter(Boolean);
    const lines = [
        ['name', `"${name}"`],
        ['role', `"${profile?.position || 'Software Engineer'}"`],
        profile?.address && ['location', `"${profile.address}"`],
        stack.length > 0 && ['stack', `[${stack.map((s) => `"${s}"`).join(', ')}]`],
        ['openToWork', 'true'],
    ].filter(Boolean);

    return (
        <div className="card overflow-hidden shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-slate-500">engineer.ts</span>
            </div>
            <pre className="whitespace-pre-wrap break-words p-5 md:p-6 font-mono text-[13px] leading-7 text-slate-300">
                <code>
                    <span className="text-secondary">const</span> <span className="text-white">engineer</span> = {'{'}
                    {'\n'}
                    {lines.map(([k, v]) => (
                        <React.Fragment key={k}>
                            {'  '}<span className="text-primary">{k}</span>: <span className={v === 'true' ? 'text-secondary' : 'text-accent'}>{v}</span>,{'\n'}
                        </React.Fragment>
                    ))}
                    {'};'}
                    <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary" />
                </code>
            </pre>
        </div>
    );
};

const Hero = ({ profile, technologies }) => {
    const firstName = profile?.firstName || 'Thadsha';
    const lastName = profile?.lastName || '';

    return (
        <section className="relative flex min-h-[100svh] items-center pt-28 pb-16">
            <div className="container-site grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
                {/* Text */}
                <div className="lg:col-span-7">
                    <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2.5 rounded-full border bg-white/[0.03] px-4 py-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span className="text-xs font-medium text-slate-300">
                            {profile?.heroBadge || 'Open to New Opportunities'}
                        </span>
                    </motion.div>

                    <motion.p {...fadeUp(0.1)} className="mt-8 font-mono text-sm text-primary">
                        Hi, my name is
                    </motion.p>

                    <motion.h1 {...fadeUp(0.15)} className="mt-3 font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                        {firstName}
                        {lastName && <span className="block text-gradient pb-1">{lastName}</span>}
                    </motion.h1>

                    <motion.p {...fadeUp(0.25)} className="mt-5 text-xl md:text-2xl font-medium text-slate-300">
                        {profile?.position || 'Software Engineer'}
                    </motion.p>

                    <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-slate-400">
                        {profile?.heroIntro || 'I build scalable software, architect reliable systems, and turn complex business challenges into practical digital solutions.'}
                    </motion.p>

                    <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a href="#projects" className="btn-primary group">
                            View My Work
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </a>
                        {profile?.resumeURL && (
                            <a href={profile.resumeURL} target="_blank" rel="noreferrer" className="btn-ghost group">
                                Download CV
                                <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
                            </a>
                        )}
                    </motion.div>

                    <motion.div {...fadeUp(0.5)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <SocialLinks profile={profile} />
                        {profile?.address && (
                            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                                <MapPin size={14} /> {profile.address}
                            </span>
                        )}
                    </motion.div>
                </div>

                {/* Code card */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative hidden lg:col-span-5 lg:block"
                >
                    <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-2xl" />
                    <CodeCard profile={profile} technologies={technologies} />
                </motion.div>
            </div>

            {/* Scroll cue */}
            <a
                href="#about"
                aria-label="Scroll to about"
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/15 p-1.5"
            >
                <motion.span
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-2 w-1 rounded-full bg-primary"
                />
            </a>
        </section>
    );
};

export default Hero;
