import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/constants';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            borderTop: '1px solid var(--color-border)',
            padding: '4rem 0 2rem 0',
            marginTop: '4rem'
        }}>
            <div className="container">
                <div className="flex flex-col items-center justify-center gap-6">
                    <motion.div
                        className="flex gap-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <a href={`mailto:${personalInfo.email}`} target="_blank" rel="noreferrer" className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                            <Mail className="icon" />
                        </a>
                        <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                            <Linkedin className="icon" />
                        </a>
                        <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                            <Github className="icon" />
                        </a>
                        <a href={personalInfo.socials.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2" title="LeetCode" style={{ color: 'var(--color-text-secondary)' }}>
                            <ExternalLink className="icon" />
                        </a>
                    </motion.div>

                    <div style={{ textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '0.875rem' }}>
                        <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
                        <p style={{ marginTop: '0.5rem' }}>Built with React, Vite & Framer Motion</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
