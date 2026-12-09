import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { highlights, personalInfo } from '../data/constants';
import LogStream from './LogStream';
import SocialLinks from './SocialLinks';

const Hero = () => {
    const reduce = useReducedMotion();
    const fade = (delay) => reduce ? {} : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay, ease: 'easeOut' },
    };

    return (
        <section id="top" className="hero">
            <div className="container">
                <div className="hero-grid">
                    <div>
                        <Motion.p className="prompt" {...fade(0)}>
                            <span className="accent">$</span> whoami<span className="caret" aria-hidden="true" />
                        </Motion.p>
                        <Motion.h1 className="hero-name" {...fade(0.08)}>
                            {personalInfo.name}
                        </Motion.h1>
                        <Motion.p className="hero-role" {...fade(0.16)}>
                            <span className="tagline">{personalInfo.role}</span>{' '}
                            <span className="sep">/</span>{' '}
                            <span className="accent tagline">{personalInfo.tagline}</span>
                        </Motion.p>
                        <Motion.p className="hero-bio" {...fade(0.24)}>
                            {personalInfo.bio}
                        </Motion.p>
                        <Motion.div className="hero-actions" {...fade(0.32)}>
                            <a href="#projects" className="btn btn-primary">
                                view projects <ArrowRight size={16} aria-hidden="true" />
                            </a>
                            <a href={`mailto:${personalInfo.email}`} className="btn btn-outline">
                                get in touch
                            </a>
                        </Motion.div>
                        <Motion.div {...fade(0.4)}>
                            <SocialLinks />
                        </Motion.div>
                    </div>

                    <Motion.div {...fade(0.3)} style={{ minWidth: 0 }}>
                        <LogStream />
                    </Motion.div>
                </div>

                <Motion.div className="highlights" {...fade(0.5)}>
                    {highlights.map(item => (
                        <div className="highlight" key={item.label}>
                            <div className="highlight-value">{item.value}</div>
                            <div className="highlight-label">{item.label}</div>
                        </div>
                    ))}
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
