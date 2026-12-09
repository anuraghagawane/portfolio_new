import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'experience', href: '#experience' },
    { name: 'projects', href: '#projects' },
    { name: 'skills', href: '#skills' },
    { name: 'education', href: '#education' },
    { name: 'contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled || mobileMenuOpen ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <a href="#top" className="logo">
                    <span className="accent">anurag</span>
                    <span className="dim">@</span>hagawane<span className="dim">:~$</span>
                </a>

                <div className="nav-links">
                    {navLinks.map(link => (
                        <a key={link.name} href={link.href} className="nav-link">
                            ./{link.name}
                        </a>
                    ))}
                </div>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenuOpen(open => !open)}
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="mobile-menu">
                    {navLinks.map(link => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="nav-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            ./{link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
