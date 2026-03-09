import { Bot, Briefcase, ExternalLink, Terminal } from 'lucide-react';

export const personalInfo = {
    name: "Anurag Hagawane",
    role: "Full Stack Developer",
    email: "anuraghagawane10@gmail.com",
    socials: {
        github: "https://github.com/anuraghagawane",
        linkedin: "https://linkedin.com/in/anurag-hagawane",
        leetcode: "https://leetcode.com/u/anurag2510"
    },
    bio: "I build scalable web applications, specializing in React, Node.js, and Python. Passionate about creating seamless user experiences and robust architectures."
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
            description: "Solved 400+ problems on LeetCode and 170+ problems on GeeksforGeeks."
        },
        {
            title: "Smart India Hackathon Finalist 2022",
            description: "Developed BIG Search for MP Police, a customized search implementation for police records."
        },
        {
            title: "Google DSC Blockchain Lead",
            description: "Conducted 5+ workshops with 300+ students on blockchain technologies and Web3 development."
        }
    ]
};

export const experience = [
    {
        role: "Full Stack Developer",
        company: "Taabi.ai (RPG Group)",
        location: "Remote, Bengaluru",
        duration: "July 2024 – Present",
        techStack: ["React", "Node.js", "Python", "Kafka", "Redis", "PostgreSQL", "MySQL", "Docker", "Kubernetes"],
        points: [
            "Built and deployed a Video Telematics system with React (MUI) and Node.js, integrated with Kafka for real-time event streaming, enabling instant alerts that reduced fleet incident response time by 15%",
            "Optimized report generation and cron jobs, cutting average load times by 80%, improving performance and scalability",
            "Designed and implemented a Role-Based Access Control (RBAC) system on the admin portal, strengthening security and reducing permission-related errors",
            "Worked with Redis for caching and session management, and containerized applications with Docker, orchestrated via Kubernetes for scalability and reliability"
        ]
    }
];

export const projects = [
    {
        title: "Remit",
        description: "A second brain app where users paste links of blogs, YouTube videos, upload documents, and search relevant data based on queries using semantic search.",
        tech: ["Python", "FastAPI", "React", "PostgreSQL", "QdrantDB"],
        points: [
            "Implemented a Chat assistant to extract insights from specific content.",
            "Built a robust scraping mechanism to retrieve data from diverse links.",
            "Integrated Qdrant vector database for high-performance semantic search."
        ],
        // Note: We use string names for icons here, and map them in the component to avoid JSX in data files if preferred,
        // but returning JSX elements is also fine for simple Vite setups.
        icon: <Bot size={24} />,
        color: "#3b82f6",
        glow: "rgba(59, 130, 246, 0.15)"
    },
    {
        title: "WeChat",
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
        description: "Decentralized Image Drive built on the blockchain to solve persistent issues in centralized drives by serving better security, transparency and authority.",
        tech: ["React", "Solidity", "Metamask", "HardHat"],
        points: [
            "Empowers users to manage files without entrusting third-party providers.",
            "Implemented robust smart contracts for secure file access management."
        ],
        icon: <ExternalLink size={24} />,
        color: "#8b5cf6",
        glow: "rgba(139, 92, 246, 0.15)"
    }
];

export const skillCategories = [
    {
        title: "Languages",
        skills: ["TypeScript", "JavaScript", "Python", "C/C++", "SQL"]
    },
    {
        title: "Frameworks & Libraries",
        skills: ["React", "Node.js", "FastAPI", "Express", "Next.js", "Material-UI"]
    },
    {
        title: "Databases",
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "QdrantDB"]
    },
    {
        title: "DevOps & Tools",
        skills: ["Docker", "Kubernetes", "AWS", "Jenkins", "ArgoCD", "GitHub Actions"]
    },
    {
        title: "Other Technologies",
        skills: ["Kafka", "Turborepo", "CI/CD", "GraphQL", "REST API", "Git"]
    }
];
