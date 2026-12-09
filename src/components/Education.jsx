import { education } from '../data/constants';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const Education = () => (
    <section id="education" className="section">
        <div className="container">
            <SectionHeader index="04" label="education" title="Education & achievements" />

            <div className="edu-grid">
                <Reveal className="card edu-card">
                    <p className="section-label">degree</p>
                    <h3>{education.degree}</h3>
                    <p className="institution">{education.institution}, {education.location}</p>
                    <p className="edu-meta">{education.duration}</p>
                    <p className="edu-meta accent">{education.grade}</p>
                </Reveal>

                <Reveal className="card" delay={0.08}>
                    <p className="section-label">achievements</p>
                    {education.achievements.map(item => (
                        <div className="achievement" key={item.title}>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </Reveal>
            </div>
        </div>
    </section>
);

export default Education;
