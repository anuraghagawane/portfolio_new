import { experience } from '../data/constants';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const Experience = () => (
    <section id="experience" className="section">
        <div className="container">
            <SectionHeader index="01" label="experience" title="Where I've worked" />

            {experience.map(job => (
                <Reveal className="job" key={job.company + job.duration}>
                    <div className="job-meta">
                        <div className="duration">{job.duration}</div>
                        <div>{job.location}</div>
                    </div>
                    <div>
                        <h3 className="job-title">{job.role}</h3>
                        <p className="job-company">{job.company}</p>
                        <ul className="bullets">
                            {job.points.map(point => <li key={point}>{point}</li>)}
                        </ul>
                        <div className="tags">
                            {job.techStack.map(tech => <span className="tag" key={tech}>{tech}</span>)}
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>
    </section>
);

export default Experience;
