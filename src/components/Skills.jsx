import { skillCategories } from '../data/constants';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const Skills = () => (
    <section id="skills" className="section">
        <div className="container">
            <SectionHeader index="03" label="skills" title="Tools I work with" />

            <Reveal className="skills-table">
                {skillCategories.map(category => {
                    const exploring = category.title.toLowerCase().includes('exploring');
                    return (
                        <div className="skill-row" key={category.title}>
                            <div className="skill-cat">{category.title}</div>
                            <div className="tags">
                                {category.skills.map(skill => (
                                    <span className={`tag ${exploring ? 'dashed' : ''}`} key={skill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </Reveal>
        </div>
    </section>
);

export default Skills;
