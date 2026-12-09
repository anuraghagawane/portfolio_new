import { ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/constants';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';

const Footer = () => (
    <footer id="contact" className="section">
        <div className="container">
            <Reveal className="contact">
                <p className="section-label"><span className="dim">05</span>{'// '}contact</p>
                <h2 className="contact-title">Let's build something reliable.</h2>
                <p className="contact-text">
                    I'm open to backend, platform and distributed-systems roles. The fastest way to reach me is email.
                </p>
                <div className="hero-actions">
                    <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
                        {personalInfo.email} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                </div>
                <SocialLinks />
            </Reveal>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} {personalInfo.name}</span>
                <span>built with react + vite</span>
            </div>
        </div>
    </footer>
);

export default Footer;
