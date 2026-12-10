import React from 'react';
import { motion } from 'framer-motion';

// Consistent heading for every section: "01 / About" label, title, optional subtitle
const SectionHeading = ({ index, label, title, subtitle, align = 'left' }) => {
    const centered = align === 'center';
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className={`mb-12 md:mb-16 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}`}
        >
            <div className={`flex items-center gap-3 font-mono text-xs md:text-sm text-primary ${centered ? 'justify-center' : ''}`}>
                <span>{index}</span>
                <span className="h-px w-8 bg-primary/50" />
                <span className="uppercase tracking-[0.2em] text-slate-400">{label}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-4 text-base md:text-lg text-slate-400 leading-relaxed">{subtitle}</p>
            )}
        </motion.div>
    );
};

export default SectionHeading;
