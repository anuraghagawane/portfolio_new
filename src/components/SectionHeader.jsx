import Reveal from './Reveal';

const SectionHeader = ({ index, label, title }) => (
    <Reveal className="section-head">
        <p className="section-label">
            <span className="dim">{index}</span>
            {'// '}{label}
        </p>
        <h2 className="section-title">{title}</h2>
    </Reveal>
);

export default SectionHeader;
