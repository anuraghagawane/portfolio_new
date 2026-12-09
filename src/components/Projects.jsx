import { motion } from 'framer-motion';
import { ExternalLink, Github, Terminal, Bot } from 'lucide-react';
import { projects } from '../data/constants';

const Projects = () => {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section id="projects" className="section relative">
            <div className="container">
                <motion.div
                    className="flex flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '4rem' }}
                >
                    <div className="badge" style={{ marginBottom: '1rem' }}>Selected Works</div>
                    <h2>Featured Projects</h2>
                </motion.div>

                <motion.div
                    className="grid grid-cols-2 lg-grid-cols-3 gap-8"
                    style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="glass-panel"
                            variants={itemVariants}
                            style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}
                        >
                            {/* Top Accent Glow */}
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: project.glow, filter: 'blur(30px)', borderRadius: '50%' }}></div>

                            <div style={{ padding: '0.75rem', background: `rgba(${parseInt(project.color.slice(1, 3), 16)}, ${parseInt(project.color.slice(3, 5), 16)}, ${parseInt(project.color.slice(5, 7), 16)}, 0.1)`, borderRadius: '0.5rem', color: project.color, width: 'max-content', marginBottom: '1.5rem' }}>
                                {project.icon}
                            </div>

                            <div className="flex justify-between items-center" style={{ gap: '1rem', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{project.title}</h3>
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`${project.title} on GitHub`}
                                        title="View source on GitHub"
                                        style={{ color: 'var(--color-text-secondary)', display: 'flex', position: 'relative', zIndex: 1 }}
                                    >
                                        <Github size={20} />
                                    </a>
                                )}
                            </div>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', flexGrow: 1, fontSize: '0.95rem' }}>
                                {project.description}
                            </p>

                            <div style={{ marginBottom: '1.5rem' }}>
                                <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', margin: 0, color: 'var(--color-text-tertiary)', fontSize: '0.875rem' }}>
                                    {project.points.map((point, i) => (
                                        <li key={i} style={{ marginBottom: '0.5rem' }}>{point}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex gap-2 flex-wrap mt-auto" style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                {project.tech.map(t => (
                                    <span key={t} style={{ fontSize: '0.75rem', fontWeight: 600, color: project.color }}>#{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
