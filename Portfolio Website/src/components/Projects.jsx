import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

const HOME_LIMIT = 6;

const Projects = ({ projects = [] }) => {
    const hasProjects = projects.length > 0;
    const featured = projects.slice(0, HOME_LIMIT);

    return (
        <section id="projects" className="section">
            <div className="container-site">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <SectionHeading
                        index="03"
                        label="Projects"
                        title={<>Featured <span className="text-gradient">work</span></>}
                        subtitle="A selection of things I've designed, built and shipped."
                    />
                    {projects.length > HOME_LIMIT && (
                        <Link to="/projects" className="btn-ghost group mb-12 md:mb-16 self-start md:self-auto">
                            View all {projects.length}
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    )}
                </div>

                {hasProjects ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {featured.map((project, i) => (
                            <ProjectCard key={project.id} project={project} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="card flex flex-col items-center justify-center gap-3 border-dashed px-6 py-16 text-center">
                        <FolderGit2 size={36} className="text-primary/70" />
                        <p className="font-display text-lg font-semibold text-white">Projects are on the way</p>
                        <p className="max-w-md text-sm text-slate-400">I'm putting together write-ups of recent work. Check back soon.</p>
                    </div>
                )}

                {hasProjects && projects.length <= HOME_LIMIT && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-12 flex justify-center"
                    >
                        <Link to="/projects" className="btn-ghost group">
                            Browse project archive
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Projects;
