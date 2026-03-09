import { motion } from 'framer-motion';
import { skillCategories } from '../data/constants';

const Skills = () => {

    return (
        <section id="skills" className="section relative">
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <motion.div
                    className="flex flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '4rem' }}
                >
                    <div className="badge" style={{ marginBottom: '1rem' }}>Technical Proficiency</div>
                    <h2>Skills & Technologies</h2>
                </motion.div>

                <div className="grid grid-cols-2 lg-grid-cols-3 gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="glass-panel"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: `2px solid var(--color-accent-${index % 2 === 0 ? 'primary' : 'secondary'})` }}
                        >
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {category.skills.map(skill => (
                                    <span
                                        key={skill}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '0.5rem',
                                            fontSize: '0.85rem',
                                            fontWeight: 500,
                                            color: 'var(--color-text-secondary)',
                                            transition: 'all var(--transition-fast)',
                                            cursor: 'default'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.borderColor = 'var(--color-accent-primary)';
                                            e.target.style.color = 'var(--color-text-primary)';
                                            e.target.style.transform = 'translateY(-2px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                                            e.target.style.color = 'var(--color-text-secondary)';
                                            e.target.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
