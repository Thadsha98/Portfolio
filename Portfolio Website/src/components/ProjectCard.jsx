import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import TechIcon from './TechIcon';

const techName = (t) => (typeof t === 'string' ? t : t?.name);

const ProjectCard = ({ project, index = 0, onOpen }) => {
    const tech = (project.technologies || []).map(techName).filter(Boolean);
    const clickable = Boolean(onOpen);

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
            onClick={clickable ? () => onOpen(project) : undefined}
            className={`group card card-hover flex h-full flex-col overflow-hidden ${clickable ? 'cursor-pointer' : ''}`}
        >
            {/* Cover */}
            <div className="relative aspect-[16/10] overflow-hidden border-b bg-gradient-to-br from-primary/15 via-secondary/10 to-transparent">
                {project.imageURL ? (
                    <img
                        src={project.imageURL}
                        alt={project.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center">
                        <FolderGit2 size={42} className="text-primary/60" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5 md:p-6">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg md:text-xl font-semibold text-white transition-colors group-hover:text-primary">
                        {project.name}
                    </h3>
                    {project.url && (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${project.name}`}
                            className="shrink-0 rounded-lg border p-2 text-slate-400 transition-colors hover:border-primary/50 hover:text-primary"
                        >
                            <ArrowUpRight size={16} />
                        </a>
                    )}
                </div>

                {project.description && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-3">{project.description}</p>
                )}

                {tech.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {tech.slice(0, 4).map((t) => (
                            <span key={t} className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-300">
                                <TechIcon name={t} size={12} />
                                {t}
                            </span>
                        ))}
                        {tech.length > 4 && (
                            <span className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-500">+{tech.length - 4}</span>
                        )}
                    </div>
                )}
            </div>
        </motion.article>
    );
};

export default ProjectCard;
