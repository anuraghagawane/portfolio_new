import { Github, Lock } from 'lucide-react';
import { projects } from '../data/constants';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const Projects = () => (
    <section id="projects" className="section">
        <div className="container">
            <SectionHeader index="02" label="projects" title="Things I've built" />

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <Reveal
                        key={project.title}
                        as="article"
                        className={`card ${project.featured ? 'featured' : ''}`}
                        delay={project.featured ? 0 : (index % 2) * 0.08}
                    >
                        <div className="card-path">
                            <span>~/projects/{slug(project.title)}</span>
                            {project.github ? (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="card-link"
                                    aria-label={`${project.title} source on GitHub`}
                                >
                                    <Github size={15} aria-hidden="true" /> source
                                </a>
                            ) : project.private ? (
                                <span className="card-link" title="Source code is private">
                                    <Lock size={14} aria-hidden="true" /> private
                                </span>
                            ) : null}
                        </div>

                        <h3 className="card-title">
                            {project.title}
                            {project.featured && <span className="featured-badge">featured</span>}
                        </h3>
                        <p className="card-desc">{project.description}</p>

                        <ul className="bullets">
                            {project.points.map(point => <li key={point}>{point}</li>)}
                        </ul>

                        <div className="tags">
                            {project.tech.map(t => <span className="tag" key={t}>{t}</span>)}
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export default Projects;
