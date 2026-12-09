import { Activity, Bot, HardDrive, Terminal } from 'lucide-react';

export const personalInfo = {
    name: "Anurag Hagawane",
    role: "Software Engineer",
    tagline: "Backend · Distributed Systems",
    email: "anuraghagawane10@gmail.com",
    socials: {
        github: "https://github.com/anuraghagawane",
        linkedin: "https://linkedin.com/in/anurag-hagawane",
        leetcode: "https://leetcode.com/u/anurag2510"
    },
    bio: "I build production backend systems: event-driven pipelines, real-time data processing and the databases behind them. I work mostly with Node.js, Go, Kafka, PostgreSQL, Redis and Elasticsearch, and I care about reliability, observability and performance."
};

export const education = {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Government College of Engineering",
    location: "Amravati, MH",
    duration: "Aug 2020 – June 2024",
    grade: "CGPA: 8.34/10",
    achievements: [
        {
            title: "Competitive Programming",
            description: "Solved 650+ problems across LeetCode and GeeksforGeeks."
        },
        {
            title: "Smart India Hackathon Finalist 2022",
            description: "Contributed to BIG Search for MP Police, a customized search implementation for police records."
        },
        {
            title: "Google DSC Blockchain Lead",
            description: "Conducted 5+ technical workshops for 300+ students on blockchain technologies and Web3 development."
        }
    ]
};

export const experience = [
    {
        role: "Software Engineer",
        company: "Taabi.ai (RPG Group)",
        location: "Remote, India",
        duration: "July 2024 – Present",
        techStack: ["Node.js", "TypeScript", "Kafka", "PostgreSQL", "Redis", "GraphQL", "Python", "Docker", "Kubernetes"],
        points: [
            "Developed backend services for a real-time video telematics and data platform using Node.js, PostgreSQL and Kafka, processing GPS telemetry and safety events for fleet monitoring and incident investigation.",
            "Built Kafka-based event processing and downstream notification workflows, contributing to a 15% reduction in fleet incident response time.",
            "Optimized PostgreSQL reporting queries and background processing through report precomputation, reducing database workload by ~80% and cutting dashboard response times from 30–40s to 9–11s.",
            "Tuned PostgreSQL schemas, indexes and historical queries for time-oriented fleet tracking and analytics workloads.",
            "Implemented retryable asynchronous notifications, Redis-backed workflows, hierarchical role-based access control and ML inference integrations for event detection.",
            "Supported containerized deployment and operations with Docker and Kubernetes, working across engineering and data science to keep production services running."
        ]
    }
];

export const projects = [
    {
        title: "Luma",
        github: "https://github.com/anuraghagawane/luma",
        description: "A distributed log management and observability platform: multi-tenant log ingestion, search and real-time monitoring, built in Go.",
        tech: ["Go", "Kafka", "Elasticsearch", "PostgreSQL", "Redis", "Docker"],
        points: [
            "Multi-tenant ingestion and query APIs with JWT and API-key auth; API keys managed in PostgreSQL and synced to Redis for fast lookup.",
            "Asynchronous Kafka worker pipeline with manual offset commits, retries with exponential backoff, dead-letter queues and a transactional outbox.",
            "Elasticsearch indexing with time-based retention and PIT + search_after pagination for deep queries.",
            "Load-tested with k6 at ~1,500 logs/sec ingestion, with Kafka consumer-lag monitoring."
        ],
        icon: <Activity size={24} />,
        color: "#10b981",
        glow: "rgba(16, 185, 129, 0.15)"
    },
    {
        title: "Remit",
        description: "An AI knowledge platform: save documents, YouTube videos and web pages, then search and chat over them with semantic retrieval.",
        tech: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "React"],
        points: [
            "Built ingestion workflows for documents, YouTube videos and web pages, transforming content for semantic search.",
            "Implemented retrieval-augmented generation (RAG) with Qdrant vector search.",
            "Added source-scoped conversational search for context-aware answers over user-provided knowledge."
        ],
        icon: <Bot size={24} />,
        color: "#3b82f6",
        glow: "rgba(59, 130, 246, 0.15)"
    },
    {
        title: "WeChat",
        github: "https://github.com/anuraghagawane/ChatApp",
        description: "Real-time MERN stack messaging app built with WebSockets for instant communication, ensuring a seamless and engaging user experience.",
        tech: ["React", "JavaScript", "WebSockets", "MongoDB"],
        points: [
            "Developed dynamic real-time messaging capabilities.",
            "Implemented secure authentication and dynamic state updates."
        ],
        icon: <Terminal size={24} />,
        color: "#ec4899",
        glow: "rgba(236, 72, 153, 0.15)"
    },
    {
        title: "ID3",
        github: "https://github.com/anuraghagawane/Idrive3.0",
        description: "Decentralized Image Drive built on the blockchain to solve persistent issues in centralized drives by serving better security, transparency and authority.",
        tech: ["React", "Solidity", "Metamask", "HardHat"],
        points: [
            "Empowers users to manage files without entrusting third-party providers.",
            "Implemented robust smart contracts for secure file access management."
        ],
        icon: <HardDrive size={24} />,
        color: "#8b5cf6",
        glow: "rgba(139, 92, 246, 0.15)"
    }
];

export const skillCategories = [
    {
        title: "Languages",
        skills: ["TypeScript", "JavaScript", "Go", "Python", "SQL", "C/C++"]
    },
    {
        title: "Backend & APIs",
        skills: ["Node.js", "Express.js", "FastAPI", "GraphQL / Apollo", "REST APIs", "WebSockets"]
    },
    {
        title: "Data & Messaging",
        skills: ["Kafka", "BullMQ", "Elasticsearch", "Event-Driven Architecture", "Async Processing"]
    },
    {
        title: "Databases & Caching",
        skills: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "Qdrant", "Query Optimization"]
    },
    {
        title: "Infrastructure",
        skills: ["Docker", "Kubernetes", "AWS", "Jenkins", "GitHub Actions", "ArgoCD", "k6"]
    },
    {
        title: "Currently Exploring",
        skills: ["Rust", "Systems Programming", "Distributed Systems", "Infrastructure Engineering"]
    }
];
