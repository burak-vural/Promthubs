
import { Prompt, Article, User } from './types';

export const CATEGORIES = [
  "Coding",
  "Creative Writing",
  "Marketing",
  "Data Analysis",
  "Image Generation",
  "Productivity",
  "Business",
  "Academic",
  "Social Media",
  "Gaming"
];

export const AI_MODELS = [
  { name: "Gemini 2.0 Flash", company: "Google", icon: "💎" },
  { name: "GPT-4o", company: "OpenAI", icon: "🧠" },
  { name: "Claude 3.5 Sonnet", company: "Anthropic", icon: "🎭" },
  { name: "Llama 3.1", company: "Meta", icon: "🦙" },
  { name: "Midjourney v6", company: "Midjourney", icon: "🎨" },
  { name: "Flux.1", company: "Black Forest", icon: "⚡" },
  { name: "Stable Diffusion 3", company: "Stability AI", icon: "🖌️" },
  { name: "Grok-1", company: "xAI", icon: "🌌" },
  { name: "Mistral Large", company: "Mistral", icon: "⛵" },
  { name: "DALL-E 3", company: "OpenAI", icon: "🖼️" }
];

export const MOCK_USER: User = {
  id: "user-1",
  name: "Alex Nebula",
  username: "alexnebula",
  email: "alex@prompthubs.com",
  avatar: "https://picsum.photos/seed/alex/200/200",
  bio: "Prompt engineer and digital architect exploring the frontier of LLMs.",
  joinedDate: "2023-11-15"
};

export const MOCK_PROMPTS: Prompt[] = [
  {
    id: "p1",
    title: "Master Python Architect",
    description: "Generates production-grade Python architectures with best practices and design patterns.",
    content: "Act as a Senior Python Software Architect. Design a modular microservice architecture for...",
    category: "Coding",
    authorId: "user-1",
    authorName: "Alex Nebula",
    authorAvatar: "https://picsum.photos/seed/alex/200/200",
    rating: 4.8,
    reviewsCount: 124,
    timestamp: "2024-05-10",
    likes: 850,
    reviews: []
  },
  {
    id: "p2",
    title: "Cinematic Image Director",
    description: "Detailed Midjourney style prompt generator for high-end cinematic photography.",
    content: "Create a photorealistic cinematic shot of a cyberpunk city at night with neon lights reflecting in rain...",
    category: "Image Generation",
    authorId: "user-3",
    authorName: "Visual Dreamer",
    authorAvatar: "https://picsum.photos/seed/dream/200/200",
    rating: 4.9,
    reviewsCount: 342,
    timestamp: "2024-05-12",
    likes: 2100,
    reviews: []
  },
  {
    id: "p3",
    title: "Ghostwriting Scribe",
    description: "Writes engaging, high-retention newsletter copy in the style of top tech writers.",
    content: "Write a 500-word newsletter segment about the impact of AI on job markets using a witty tone...",
    category: "Creative Writing",
    authorId: "user-4",
    authorName: "Lexi Write",
    authorAvatar: "https://picsum.photos/seed/lexi/200/200",
    rating: 4.5,
    reviewsCount: 89,
    timestamp: "2024-05-13",
    likes: 420,
    reviews: []
  },
  {
    id: "p4",
    title: "SEO Content Planner",
    description: "Builds full 30-day SEO strategies based on specific keywords.",
    content: "Generate a 30-day content calendar for a SaaS platform focused on keyword...",
    category: "Marketing",
    authorId: "user-5",
    authorName: "Marketing Guru",
    authorAvatar: "https://picsum.photos/seed/market/200/200",
    rating: 4.7,
    reviewsCount: 210,
    timestamp: "2024-05-14",
    likes: 1100,
    reviews: []
  },
  { id: "p5", title: "Social Media Strategist", description: "Viral thread generator.", content: "...", category: "Social Media", authorId: "u5", authorName: "GrowthHacker", authorAvatar: "https://picsum.photos/seed/5/200/200", rating: 4.6, reviewsCount: 45, timestamp: "2024-05-15", likes: 320, reviews: [] },
  { id: "p6", title: "Game Lore Crafter", description: "Detailed RPG worldbuilding.", content: "...", category: "Gaming", authorId: "u6", authorName: "DM_Master", authorAvatar: "https://picsum.photos/seed/6/200/200", rating: 4.9, reviewsCount: 67, timestamp: "2024-05-16", likes: 890, reviews: [] },
  { id: "p7", title: "React Performance Tuner", description: "Audit your React code.", content: "...", category: "Coding", authorId: "u7", authorName: "HookExpert", authorAvatar: "https://picsum.photos/seed/7/200/200", rating: 4.4, reviewsCount: 23, timestamp: "2024-05-17", likes: 150, reviews: [] },
  { id: "p8", title: "SaaS Business Plan", description: "Step-by-step startup guide.", content: "...", category: "Business", authorId: "u8", authorName: "FounderX", authorAvatar: "https://picsum.photos/seed/8/200/200", rating: 4.8, reviewsCount: 91, timestamp: "2024-05-18", likes: 670, reviews: [] },
  { id: "p9", title: "Academic Proofreader", description: "Thesis level editing.", content: "...", category: "Academic", authorId: "u9", authorName: "ProfessorP", authorAvatar: "https://picsum.photos/seed/9/200/200", rating: 4.7, reviewsCount: 156, timestamp: "2024-05-19", likes: 1200, reviews: [] },
  { id: "p10", title: "SQL Query Master", description: "Complex join generator.", content: "...", category: "Data Analysis", authorId: "u10", authorName: "DBA_Guru", authorAvatar: "https://picsum.photos/seed/10/200/200", rating: 4.6, reviewsCount: 44, timestamp: "2024-05-20", likes: 530, reviews: [] }
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "a1",
    title: "The Future of Prompt Engineering",
    excerpt: "Why understanding context is becoming more important than specific keywords as LLMs evolve.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    author: "Dr. AI",
    date: "2024-05-01"
  },
  {
    id: "a2",
    title: "Midjourney vs. DALL-E 3",
    excerpt: "A deep dive into which image generation model reigns supreme for photorealism and artistic style in 2024.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    author: "Art Finder",
    date: "2024-05-05"
  },
  {
    id: "a3",
    title: "The Rise of Video AI: Veo and Beyond",
    excerpt: "How text-to-video models are transforming the entertainment industry and creative workflows.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?auto=format&fit=crop&q=80&w=800",
    author: "Motion Geek",
    date: "2024-05-10"
  },
  {
    id: "a4",
    title: "Prompting for Developers: Cursor & Copilot",
    excerpt: "Maximizing productivity using the latest AI-first code editors and effective prompting strategies.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    author: "Code Master",
    date: "2024-05-15"
  },
  {
    id: "a5",
    title: "Mastering Negative Prompts",
    excerpt: "Learn how to use exclusion techniques to fine-tune your generative art results and remove artifacts.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    author: "Prompt King",
    date: "2024-05-18"
  },
  {
    id: "a6",
    title: "AI Ethics in 2024",
    excerpt: "Addressing bias, ownership, and the moral implications of widespread generative AI usage.",
    content: "Full content here...",
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=800",
    author: "Ethics Watch",
    date: "2024-05-20"
  }
];

export const MOCK_EDUCATION = [
  {
    id: "e1",
    title: "Prompt Engineering Masterclass",
    type: "Full Course",
    duration: "4.5 Hours",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4628c9757?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Master the architecture of LLM interactions from zero to professional deployments."
  },
  {
    id: "e2",
    title: "Visual Narrative Design",
    type: "Quick Lab",
    duration: "15 Mins",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    excerpt: "Learn to control lighting and composition using descriptive AI modifiers."
  },
  {
    id: "e3",
    title: "Gemini API Protocols",
    type: "Workshop",
    duration: "45 Mins",
    level: "Advanced",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    excerpt: "A deep dive into integrating multimodal models into enterprise workflows."
  },
  {
    id: "e4",
    title: "The AI Career Blueprint 2025",
    type: "Full Path",
    duration: "Path",
    level: "Professional",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Strategic roadmap for scaling your influence in the generative economy."
  }
];
