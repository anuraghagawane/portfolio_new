import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// A simulated "live tail" in the style of Luma. Decorative only: the lines are
// generated in the browser, not read from a real system.
const TEMPLATES = [
    ['INFO', 'ingest-api', () => `batch accepted tenant=${tenant()} n=${pick([128, 256, 512])}`],
    ['INFO', 'kafka-worker', () => `committed offset p=${rand(0, 5)} off=${rand(880000, 899999)}`],
    ['INFO', 'es-indexer', () => `bulk indexed ${pick([256, 512])} docs in ${rand(18, 64)}ms`],
    ['DEBUG', 'auth', () => `api key cache hit tenant=${tenant()}`],
    ['INFO', 'outbox-relay', () => `published ${rand(8, 64)} events to logs.raw`],
    ['WARN', 'es-indexer', () => `bulk 429, retry ${rand(1, 3)}/5 backoff=${pick([200, 400, 800])}ms`],
    ['INFO', 'query-api', () => `search_after page=${rand(2, 9)} took=${rand(9, 40)}ms`],
    ['ERROR', 'kafka-worker', () => `max retries exceeded, routed to logs.dlq`],
    ['INFO', 'kafka-worker', () => `consumer lag=${rand(0, 120)} group=indexers`],
];
const WEIGHTS = [5, 5, 4, 3, 3, 1, 3, 0.4, 2];

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}
function tenant() {
    return `t_${Math.random().toString(16).slice(2, 6)}`;
}
function weightedTemplate() {
    const total = WEIGHTS.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < TEMPLATES.length; i++) {
        r -= WEIGHTS[i];
        if (r <= 0) return TEMPLATES[i];
    }
    return TEMPLATES[0];
}

let nextId = 0;
function makeLine(date = new Date()) {
    const [level, svc, msg] = weightedTemplate();
    const time = date.toTimeString().slice(0, 8) + '.' + String(date.getMilliseconds()).padStart(3, '0');
    return { id: nextId++, time, level, svc, msg: msg() };
}

const MAX_LINES = 14;

function initialLines() {
    const now = Date.now();
    return Array.from({ length: MAX_LINES }, (_, i) => makeLine(new Date(now - (MAX_LINES - i) * 420)));
}

const LogStream = () => {
    const reduce = useReducedMotion();
    const [lines, setLines] = useState(initialLines);

    useEffect(() => {
        if (reduce) return undefined;
        const timer = setInterval(() => {
            setLines(prev => [...prev.slice(-(MAX_LINES - 1)), makeLine()]);
        }, 650);
        return () => clearInterval(timer);
    }, [reduce]);

    return (
        <div className="terminal" aria-label="Simulated log stream from Luma" role="img">
            <div className="terminal-bar">
                <div className="terminal-dots" aria-hidden="true"><span /><span /><span /></div>
                <div className="terminal-title">luma — live tail</div>
                <span className="live-badge">{reduce ? 'paused' : 'live'}</span>
            </div>
            <div className="terminal-body" aria-hidden="true">
                {lines.map(line => (
                    <div className="log-line" key={line.id}>
                        <span className="log-time">{line.time}</span>
                        <span className={`log-level ${line.level}`}>{line.level}</span>
                        <span className="log-svc">{line.svc}</span>
                        <span className="log-msg">{line.msg}</span>
                    </div>
                ))}
            </div>
            <div className="terminal-foot">
                <span>go · kafka · elasticsearch</span>
                <span>simulated feed</span>
            </div>
        </div>
    );
};

export default LogStream;
