import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/constants';

const links = [
    { label: 'github', href: personalInfo.socials.github, Icon: Github },
    { label: 'linkedin', href: personalInfo.socials.linkedin, Icon: Linkedin },
    { label: 'leetcode', href: personalInfo.socials.leetcode, Icon: Code2 },
    { label: 'email', href: `mailto:${personalInfo.email}`, Icon: Mail },
];

const SocialLinks = () => (
    <div className="social-links">
        {links.map(link => {
            const { label, href } = link;
            const Icon = link.Icon;
            return (
            <a
                key={label}
                href={href}
                className="social-link"
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
                <Icon size={16} aria-hidden="true" />
                {label}
            </a>
            );
        })}
    </div>
);

export default SocialLinks;
