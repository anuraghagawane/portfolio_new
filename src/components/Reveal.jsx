import { motion, useReducedMotion } from 'framer-motion';

// Fades content up the first time it scrolls into view.
const Reveal = ({ children, delay = 0, className, as = 'div' }) => {
    const reduce = useReducedMotion();
    const Component = motion[as];

    if (reduce) {
        const Static = as;
        return <Static className={className}>{children}</Static>;
    }

    return (
        <Component
            className={className}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay, ease: 'easeOut' }}
        >
            {children}
        </Component>
    );
};

export default Reveal;
