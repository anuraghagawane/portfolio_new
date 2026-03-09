import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="section relative">
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>

                <motion.div
                    className="flex flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="badge" style={{ marginBottom: '1rem' }}>Professional Work</div>
                    <h2>Experience</h2>
                </motion.div>

                <div style={{ maxWidth: '800px', margin: '4rem auto 0 auto' }}>

                    <motion.div
                        className="glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{ position: 'relative', overflow: 'hidden' }}
                    >
                        {/* Subtle glow effect */}
                        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '300px', height: '100px', background: 'var(--color-accent-glow)', filter: 'blur(50px)' }}></div>

                        <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem', position: 'relative' }}>
                            <div className="flex gap-4 items-center">
                                <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', color: 'var(--color-accent-primary)' }}>
                                    <Briefcase size={28} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0 }}>Full Stack Developer</h3>
                                    <p style={{ margin: 0, color: 'var(--color-text-primary)', fontWeight: 500, fontSize: '1.1rem' }}>Taabi.ai (RPG Group)</p>
                                </div>
                            </div>
                            <div className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                July 2024 – Present | Remote, Bengaluru
                            </div>
                        </div>

                        <ul style={{ listStyleType: 'none', padding: 0, margin: 0, position: 'relative' }}>
                            {[
                                "Built and deployed a Video Telematics system with React (MUI) and Node.js, integrated with Kafka for real-time event streaming, enabling instant alerts that reduced fleet incident response time by 15%",
                                "Optimized report generation and cron jobs, cutting average load times by 80%, improving performance and scalability",
                                "Designed and implemented a Role-Based Access Control (RBAC) system on the admin portal, strengthening security and reducing permission-related errors",
                                "Worked with Redis for caching and session management, and containerized applications with Docker, orchestrated via Kubernetes for scalability and reliability"
                            ].map((item, index) => (
                                <li key={index} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                                    <span style={{ position: 'absolute', left: 0, top: '0.5rem', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-accent-primary)', boxShadow: '0 0 8px var(--color-accent-primary)' }}></span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="flex gap-2 items-center" style={{ flexWrap: 'wrap', marginTop: '2rem', position: 'relative' }}>
                            {["React", "Node.js", "Python", "Kafka", "Redis", "PostgreSQL", "MySQL", "Docker", "Kubernetes"].map(tech => (
                                <span key={tech} style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.25rem', color: 'var(--color-text-secondary)' }}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Experience;
