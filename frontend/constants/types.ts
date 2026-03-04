export interface Skill {
    name: string;
    category: string;
    icon: string;
}

export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    techStack: string[];
    liveUrl: string;
    githubUrl: string | null;
}

export interface Timeline {
    year: string;
    title: string;
    company: string;
    description: string;
}