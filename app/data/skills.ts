export interface Skill {
    id: number;
    name: string;
    icon: string;
    level: number; // 1-5 scale
    category: 'frontend' | 'backend' | 'database' | 'tools' | 'other';
}

export const skills: Skill[] = [
    // Frontend
    {
        id: 1,
        name: "Angular",
        icon: "angular",
        level: 5,
        category: "frontend"
    },
    {
        id: 2,
        name: "React.js",
        icon: "react",
        level: 5,
        category: "frontend"
    },
    {
        id: 3,
        name: "JavaScript",
        icon: "javascript",
        level: 5,
        category: "frontend"
    },
    {
        id: 4,
        name: "TypeScript",
        icon: "typescript",
        level: 5,
        category: "frontend"
    },

    // Backend
    {
        id: 5,
        name: "Python",
        icon: "python",
        level: 5,
        category: "backend"
    },
    {
        id: 6,
        name: "Flask",
        icon: "python",
        level: 5,
        category: "backend"
    },
    {
        id: 7,
        name: "FastAPI",
        icon: "python",
        level: 5,
        category: "backend"
    },
    {
        id: 8,
        name: "Node.js",
        icon: "nodejs",
        level: 4,
        category: "backend"
    },
    {
        id: 9,
        name: "RESTful APIs",
        icon: "api",
        level: 5,
        category: "backend"
    },
    {
        id: 10,
        name: "GraphQL",
        icon: "graphql",
        level: 4,
        category: "backend"
    },

    // Database
    {
        id: 11,
        name: "MySQL",
        icon: "mysql",
        level: 4,
        category: "database"
    },
    {
        id: 12,
        name: "Redis",
        icon: "redis",
        level: 4,
        category: "database"
    },

    // Cloud
    {
        id: 13,
        name: "AWS (EC2, S3, Lambda)",
        icon: "aws",
        level: 4,
        category: "tools"
    },

    // System Design & Other
    {
        id: 14,
        name: "Distributed Systems",
        icon: "system",
        level: 4,
        category: "other"
    },
    {
        id: 15,
        name: "Scalable Architecture",
        icon: "architecture",
        level: 4,
        category: "other"
    },
    {
        id: 16,
        name: "Performance Optimization",
        icon: "performance",
        level: 5,
        category: "other"
    }
];