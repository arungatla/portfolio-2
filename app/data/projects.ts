export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    githubUrl: string;
    liveUrl?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce platform built with Next.js, Node.js, and MongoDB. Features include user authentication, product management, cart functionality, and payment integration.",
        image: "/projects/ecommerce.jpg",
        tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
        githubUrl: "https://github.com/arungatla/ecommerce-platform",
        liveUrl: "https://ecommerce-platform.vercel.app"
    },
    {
        id: 2,
        title: "AI Content Generator",
        description: "An AI-powered content generation tool that helps users create blog posts, social media content, and marketing copy using OpenAI's GPT models.",
        image: "/projects/ai-generator.jpg",
        tags: ["React", "OpenAI API", "Node.js", "Express"],
        githubUrl: "https://github.com/arungatla/ai-content-generator"
    },
    {
        id: 3,
        title: "Task Management App",
        description: "A collaborative task management application with real-time updates, team workspaces, and progress tracking features.",
        image: "/projects/task-app.jpg",
        tags: ["React", "Firebase", "Tailwind CSS", "Redux"],
        githubUrl: "https://github.com/arungatla/task-management-app",
        liveUrl: "https://task-management-app.vercel.app"
    },
    {
        id: 4,
        title: "Portfolio Website",
        description: "A modern portfolio website built with Next.js and GSAP animations to showcase projects and skills.",
        image: "/projects/portfolio.jpg",
        tags: ["Next.js", "GSAP", "Tailwind CSS", "TypeScript"],
        githubUrl: "https://github.com/arungatla/portfolio-website",
        liveUrl: "https://arungatla-portfolio.com"
    }
];