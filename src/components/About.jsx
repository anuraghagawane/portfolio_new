import { motion } from 'framer-motion';
import { BookOpen, Trophy, GraduationCap, FastForward } from 'lucide-react';
import { education } from '../data/constants';

const About = () => {
    // Map icons to achievement titles based on index or keywords. For simplicity, we use an array.
    const achievementIcons = [FastForward, Trophy, BookOpen];

    return (
        <section id="about" className="section relative">
            <div className="container">
                <motion.div
                    className="flex flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="badge" style={{ marginBottom: '1rem' }}>About Me</div>
                    <h2>Education & Achievements</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 4rem auto' }}>
                        A strong foundation in computer science, algorithms and competitive programming.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 gap-8">
                    {/* Education */}
                    <motion.div
                        className="glass-panel relative overflow-hidden"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--color-accent-glow)', borderRadius: '50%', filter: 'blur(30px)', zIndex: 0 }}></div>

                        <div className="flex items-center gap-4 relative z-10" style={{ marginBottom: '2rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem', color: 'var(--color-accent-primary)' }}>
                                <GraduationCap size={28} />
                            </div>
                            <h3 style={{ margin: 0 }}>Education</h3>
                        </div>

                        <div className="relative z-10 border-l" style={{ position: 'relative', borderLeft: '2px solid var(--color-border)', marginLeft: '1.5rem', paddingLeft: '2rem', paddingBottom: '1rem' }}>
                            <div style={{ position: 'absolute', width: '14px', height: '14px', borderRadius: '50%', background: 'var(--color-accent-primary)', left: '-8px', top: '0.35rem', boxShadow: '0 0 10px var(--color-accent-primary)' }}></div>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{education.institution}</h4>
                            <p style={{ color: 'var(--color-accent-primary)', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{education.location} | {education.duration}</p>
                            <p style={{ color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>{education.degree}</p>
                            <div className="badge" style={{ background: 'rgba(255,255,255,0.05)', display: 'inline-block' }}>{education.grade}</div>
                        </div>
                    </motion.div>

                    {/* Core Achievements */}
                    <motion.div
                        className="flex flex-col gap-6"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        {education.achievements.map((achievement, index) => {
                            const Icon = achievementIcons[index % achievementIcons.length];
                            const colors = [
                                { bg: 'rgba(236, 72, 153, 0.1)', text: '#ec4899' },
                                { bg: 'rgba(139, 92, 246, 0.1)', text: '#8b5cf6' },
                                { bg: 'rgba(59, 130, 246, 0.1)', text: '#3b82f6' }
                            ];
                            const color = colors[index % colors.length];

                            return (
                                <div key={index} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                                    <div style={{ padding: '0.75rem', background: color.bg, borderRadius: '0.75rem', color: color.text, flexShrink: 0 }}>
                                        <Icon size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{achievement.title}</h4>
                                        <p style={{ margin: 0, fontSize: '0.95rem' }} dangerouslySetInnerHTML={{ __html: achievement.description.replace(/(\d+\+ problems)/g, '<strong>$1</strong>') }}></p>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
