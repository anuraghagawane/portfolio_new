import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/constants';

const Hero = () => {
    return (
        <section id="home" className="section flex items-center justify-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className="grid grid-cols-2 items-center gap-8">

                    <motion.div
                        className="flex flex-col gap-6"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div>
                            <motion.div
                                className="badge"
                                style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent-primary)' }}></span>
                                Available for new opportunities
                            </motion.div>
                            <h1 style={{ marginBottom: '1rem' }}>
                                Hi, I'm <br />
                                <span className="text-gradient">{personalInfo.name}</span>
                            </h1>
                            <h2 className="text-gradient-accent" style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>
                                {personalInfo.role}
                            </h2>
                            <p style={{ fontSize: '1.1rem', maxWidth: '500px' }}>
                                {personalInfo.bio}
                            </p>
                        </div>

                        <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                            <a href="#projects" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                                View Projects
                                <ArrowRight size={18} />
                            </a>
                            <a href={`mailto:${personalInfo.email}`} className="btn btn-outline" style={{ textDecoration: 'none' }}>
                                Contact Me
                            </a>
                        </div>

                        <div className="flex gap-4 items-center" style={{ marginTop: '1rem' }}>
                            <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="glass-panel flex justify-center items-center" style={{ padding: 0, width: '48px', height: '48px', borderRadius: '50%' }}>
                                <Github size={20} />
                            </a>
                            <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="glass-panel flex justify-center items-center" style={{ padding: 0, width: '48px', height: '48px', borderRadius: '50%' }}>
                                <Linkedin size={20} />
                            </a>
                            <a href={`mailto:${personalInfo.email}`} className="glass-panel flex justify-center items-center" style={{ padding: 0, width: '48px', height: '48px', borderRadius: '50%' }}>
                                <Mail size={20} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div style={{ position: 'relative', width: '100%', maxWidth: '400px', aspectRatio: '1/1' }}>
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(135deg, var(--color-accent-primary) 0%, var(--color-accent-secondary) 100%)',
                                    borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                                    opacity: 0.2,
                                    animation: 'morph 8s ease-in-out infinite',
                                    filter: 'blur(30px)'
                                }}
                            />
                            <div
                                className="glass-panel flex items-center justify-center flex-col gap-4"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '50%',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    position: 'relative',
                                    zIndex: 2,
                                    background: 'rgba(20, 20, 20, 0.6)'
                                }}
                            >
                                <div style={{ fontSize: '4rem', fontWeight: 800, fontFamily: 'var(--font-heading)', background: 'linear-gradient(135deg, #fff, #555)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    AH
                                </div>
                                <div className="badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--color-accent-primary)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
                                    Competitive Programmer
                                </div>
                            </div>
                        </div>
                        <style>{`
              @keyframes morph {
                0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
                50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
                100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
              }
            `}</style>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
