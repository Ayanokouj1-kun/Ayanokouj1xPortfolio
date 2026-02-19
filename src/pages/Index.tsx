import { useState, useEffect } from "react";
import { Github, Facebook, Moon, Sun, ArrowDown, ArrowUp, ExternalLink, Menu, X, Loader2 } from "lucide-react";
import IOT01 from "../assets/projects/IOT01.mp4";
import IOT02 from "../assets/projects/IOT02.mp4";
import IOT03 from "../assets/projects/IOT03.mp4";
import IOT04 from "../assets/projects/IOT04.mp4";
import EMOTION_ROOM_VIDEO from "../assets/projects/emotionroomDEMO.mp4";

// Project Videos & Images
import BAT_VIDEO from "../assets/projects/BATSystemDEMO.mp4";
import DICT_VIDEO from "../assets/projects/DICTSystemDEMO.mp4";
import SDA_VIDEO from "../assets/projects/SDAWebDEMO.mp4";
import SCHOOL_FIGHTER_VIDEO from "../assets/projects/SchoolFighterDEMO.mp4";
import BOOKHAVEN_VIDEO from "../assets/projects/BookHavenDEMO.mp4";
import MABS_GPT_VIDEO from "../assets/projects/MabsGPTDEMO.mp4";
import ANIME_DB_VIDEO from "../assets/projects/AnimeDBDEMO.mp4";
import SPOTIFY_DB_VIDEO from "../assets/projects/SpotifyDBScrapeDEMO.mp4";
import M2N2_VIDEO from "../assets/projects/M2N2DEMO.mp4";
import CRUD_VIDEO from "../assets/projects/CRUDDEMO.mp4";
import JKSHOP_VIDEO from "../assets/projects/JKShopDEMO.mp4";
import POS_VIDEO from "../assets/projects/POSDEMO.mp4";
import QUIZIO_VIDEO from "../assets/projects/QuizIODEMO.mp4";
import HEARTCHAIN_IMG from "../assets/projects/heartchain.png";
import ANONYSEUM_IMG from "../assets/projects/anonyseum.png";

import EMOTION_ROOM_PDF from "../assets/pdf/CT 103_Emotion Room - Environment Mood Detection and Smart Response System.pdf";
import EMOTION_ROOM_CODE from "../assets/ino/EmotionRoomCODECT3.ino?url";
import { Download, FileText, Code2, Construction, Rocket, Instagram, Music, MessageSquare, Gamepad2 } from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────────── */

const techStack1 = ["React", "Next.js", "TypeScript", "Rust", "Java", "Python", "Node.js", "TensorFlow"];
const techStack2 = ["C++", "Flutter", "PostgreSQL", "MongoDB", "Docker", "Supabase", "GraphQL", "FastAPI"];

const projects = [
    {
        title: "HeartChain - Virtual LoveLetter",
        tags: ["Vite", "Typescript", "React", "Shadcn-ui", "Tailwind", "API", "Vercel"],
        image: HEARTCHAIN_IMG,
        link: "https://heartchain-gamma.vercel.app",
    },
    {
        title: "AnonySeum - Anonymous Museum",
        tags: ["Vite", "Typescript", "React", "Shadcn-ui", "Tailwind", "Supabase", "Vercel"],
        image: ANONYSEUM_IMG,
        link: "https://anonyseum.vercel.app/",
    },
    {
        title: `BAT: A Blockchain-Powered Anti-Counterfeit Product Tracking System Using the ECDSA Cryptographic Algorithm`,
        tags: ["HTML", "CSS", "PHP", "MySQL", "Blockchain Technology", "Javascript", "Cryptography", "Smart Contract"],
        image: "placeholder.svg",
        video: BAT_VIDEO,
    },
    {
        title: "Department of Information and Communications Technology (DICT) E-report System",
        tags: ["Bootstrap", "HTML", "CSS", "PHP", "MySQL", "Javascript", "Digital Documents"],
        image: "placeholder.svg",
        video: DICT_VIDEO,
    },
    {
        title: "Seventh Day Adventist Website (Under Development)",
        tags: ["HTML", "CSS"],
        image: "placeholder.svg",
        video: SDA_VIDEO,
    },
    {
        title: "School Fighter - Parody Game",
        tags: ["HTML", "CSS", "JavaScript", "Gemini AI", "MYSQL", "PHP"],
        image: "placeholder.svg",
        video: SCHOOL_FIGHTER_VIDEO,
    },
    {
        title: "BookHaven - Online Bookshop",
        tags: ["ReactJS", "HTML", "CSS", "Javascript"],
        image: "placeholder.svg",
        video: BOOKHAVEN_VIDEO,
    },
    {
        title: "MabsGPT - Personal AI Chatbot",
        tags: ["Venv", "Python", "HTML", "CSS", "API"],
        image: "placeholder.svg",
        video: MABS_GPT_VIDEO,
    },
    {
        title: "Anime Local Database",
        tags: ["Venv", "Python", "HTML", "CSS", "API"],
        image: "placeholder.svg",
        video: ANIME_DB_VIDEO,
    },
    {
        title: "Spotify DB Scrape (Under Development)",
        tags: ["Venv", "Python", "HTML", "CSS", "API"],
        image: "placeholder.svg",
        video: SPOTIFY_DB_VIDEO,
    },
    {
        title: "M2N2 Ecommerce BikeShop with Payment Integration",
        tags: ["Bootstrap", "PHP", "HTML", "CSS", "Javascript", "MYSQL", "API"],
        image: "placeholder.svg",
        video: M2N2_VIDEO,
    },
    {
        title: "CREATE READ UPDATE DELETE (CRUD)",
        tags: ["PHP", "HTML", "CSS", "Javascript", "MYSQL"],
        image: "placeholder.svg",
        video: CRUD_VIDEO,
    },
    {
        title: "JKShop Ecommerce Website",
        tags: ["Bootstrap", "PHP", "HTML", "CSS", "Javascript", "MYSQL", "API"],
        image: "placeholder.svg",
        video: JKSHOP_VIDEO,
    },
    {
        title: "Point of Sale (POS) System",
        tags: ["Laravel", "PHP", "HTML", "CSS", "Javascript", "MYSQL"],
        image: "placeholder.svg",
        video: POS_VIDEO,
    },
    {
        title: "Quiz.IO (Quiz Game)",
        tags: ["Laravel", "PHP", "HTML", "CSS", "Javascript", "MYSQL"],
        image: "placeholder.svg",
        video: QUIZIO_VIDEO,
    },
];

const iotProjects = [
    { id: 0, video: IOT01, title: "IOT System 1", tags: ["IOT", "Hardware", "ESP32"] },
    { id: 1, video: IOT02, title: "IOT System 2", tags: ["IOT", "Hardware", "ESP32"] },
    { id: 2, video: IOT03, title: "IOT System 3", tags: ["IOT", "BLYNK APP", "ESP32"] },
    { id: 3, video: IOT04, title: "IOT System 4", tags: ["IOT", "Hardware", "ESP32"] },
];

const skills = [
    "C++", "Java", "JavaScript", "TypeScript", "Go", "Python", "PHP", "Swift", "Dart",
    "React", "Next.js", "Angular", "Vue.js", "TailwindCSS", "React Native", "Flutter",
    "Node.js", "Express.js", "FastAPI", "Laravel", "TensorFlow", "PyTorch", "Docker",
    "MongoDB", "PostgreSQL", "MySQL", "Redis", "GraphQL", "Supabase", "Git", "Web 3.0", "Smart Contracts"
];

/* ─── COMPONENTS ───────────────────────────────────────────── */

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
    const doubled = [...items, ...items, ...items, ...items];
    return (
        <div className="overflow-hidden bg-theme py-4 transition-colors duration-300 border-y border-theme/5">
            <div className={`flex whitespace-nowrap ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
                {doubled.map((item, i) => (
                    <span key={i} className="flex items-center gap-4 mx-4">
                        <span className="w-2 h-2 bg-lime rounded-full"></span>
                        <span className={`text-theme text-lg font-medium ${i % 2 !== 0 ? "text-lime italic" : ""}`}>
                            {item}
                        </span>
                    </span>
                ))}
            </div>
        </div>
    );
}

/* ─── COMPONENTS ────────────────────────────────────────────── */

const MediaWrapper = ({ type = 'video', src, className, poster, onClick, controls = false }: {
    type?: 'video' | 'image',
    src: string,
    className?: string,
    poster?: string,
    onClick?: () => void,
    controls?: boolean
}) => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className={`relative h-full w-full overflow-hidden ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-theme/10 backdrop-blur-[2px] z-[5]">
                    <Loader2 size={24} className="text-lime animate-spin opacity-40" />
                </div>
            )}
            {type === 'video' ? (
                <video
                    src={src}
                    poster={poster}
                    autoPlay={!controls}
                    muted={!controls}
                    loop
                    playsInline
                    controls={controls}
                    onLoadedData={() => setIsLoading(false)}
                    className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-700`}
                />
            ) : (
                <img
                    src={src}
                    alt=""
                    onLoad={() => setIsLoading(false)}
                    className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-700`}
                />
            )}
        </div>
    );
};

/* ─── MAIN ──────────────────────────────────────────────────── */

export default function Index() {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [badgeDismissed, setBadgeDismissed] = useState(false);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const [showDevPopup, setShowDevPopup] = useState(false);
    const [phTime, setPhTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                timeZone: 'Asia/Manila',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            });
            setPhTime(timeString);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", isDarkMode ? "dark" : "light");
    }, [isDarkMode]);

    // Optimized mouse tracking using CSS variables to avoid React re-renders
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Observer for reveal animations
    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal-active");
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="min-h-screen transition-colors duration-300 relative cursor-default">
            {/* Flashlight Cursor Effect */}
            <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block overflow-hidden will-change-[background]">
                {/* Large Radial Spotlight using CSS variables */}
                <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(circle 250px at var(--mouse-x, -500px) var(--mouse-y, -500px), ${isDarkMode ? 'rgba(163, 230, 53, 0.15)' : 'rgba(0, 0, 0, 0.08)'}, transparent 80%)`
                    }}
                ></div>
            </div>
            <main className="min-h-screen bg-theme overflow-x-hidden">

                {/* ── NAVBAR ─────────────────────────────────────────── */}
                <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 p-4 ${scrolled ? "translate-y-0" : ""}`}>
                    <div className="container mx-auto">
                        <div className={`flex items-center justify-between px-4 md:px-6 py-3 rounded-2xl transition-all duration-300 ${scrolled ? "liquid-glass" : "bg-transparent"}`}>
                            <a href="/" className="text-theme text-lg md:text-xl font-bold group flex items-center gap-1 relative z-[60]">
                                <span className="text-lime">.</span>
                                <span className="group-hover:tracking-wider transition-all duration-300">ayanokouj1x</span>
                            </a>

                            <nav className="hidden md:flex items-center gap-1 bg-theme/10 rounded-full px-2 py-1">
                                {["about", "skills", "projects", "contact"].map((link, i) => (
                                    <a
                                        key={link}
                                        href={`#${link}`}
                                        className="relative px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 text-muted hover:text-theme hover:bg-theme/10 active:scale-95"
                                    >
                                        {link}
                                    </a>
                                ))}
                            </nav>

                            <div className="hidden md:flex items-center gap-4">
                                <a href="mailto:moncadaneilchristian@gmail.com" className="text-muted hover:text-lime transition-all duration-300 text-sm font-medium">
                                    moncadaneilchristian@gmail.com
                                </a>
                                <button
                                    onClick={() => setIsDarkMode(!isDarkMode)}
                                    className="p-2 rounded-full transition-all duration-300 bg-theme/10 text-theme hover:text-lime hover:bg-theme/20"
                                    aria-label="Toggle Theme"
                                >
                                    {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                                </button>
                            </div>

                            {/* Mobile Toggle */}
                            <div className="flex md:hidden items-center gap-2 relative z-[60]">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="p-2 rounded-full transition-all duration-300 bg-theme/10 text-theme hover:text-lime hover:bg-theme/20"
                                    aria-label="Toggle Menu"
                                >
                                    {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* ── MOBILE MENU OVERLAY ──────────────────────────── */}
                <div className={`fixed inset-0 z-[55] md:hidden transition-all duration-500 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
                    <div className="absolute inset-0 bg-theme"></div>
                    <div className="relative h-full flex flex-col justify-center px-8">
                        <nav className="space-y-2">
                            {[
                                { label: "About", id: "01", target: "#about" },
                                { label: "Skills", id: "02", target: "#skills" },
                                { label: "Projects", id: "03", target: "#projects" },
                                { label: "Contact", id: "04", target: "#contact" }
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.target}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`block transform transition-all duration-500 ${isMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
                                    style={{ transitionDelay: `${i * 100}ms` }}
                                >
                                    <div className="flex items-center py-4 border-b border-theme/10 group">
                                        <span className="text-4xl font-black transition-all duration-500 text-theme group-hover:text-lime group-hover:translate-x-6">
                                            {item.label}
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </nav>
                        <div className={`mt-12 transition-all duration-500 delay-500 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                            <p className="text-muted text-sm mb-4">Get in touch</p>
                            <a href="mailto:moncadaneilchristian@gmail.com" className="text-lime text-xl block mb-2 font-bold">moncadaneilchristian@gmail.com</a>
                            <span className="text-theme opacity-70 text-lg block mb-6 font-medium">(+63) 985 791 1962</span>
                            <div className="flex items-center gap-4">
                                <a href="https://facebook.com/NCFMoncada" className="w-12 h-12 rounded-full bg-theme/10 flex items-center justify-center text-theme hover:bg-lime hover:text-black transition-all duration-300">
                                    <Facebook size={20} />
                                </a>
                                <a href="https://github.com/Ayanokouj1-kun/Ayanokouj1x" className="w-12 h-12 rounded-full bg-theme/10 flex items-center justify-center text-theme hover:bg-lime hover:text-black transition-all duration-300">
                                    <Github size={20} />
                                </a>
                                <a href="https://www.instagram.com/ncfm_011703" className="w-12 h-12 rounded-full bg-theme/10 flex items-center justify-center text-theme hover:bg-lime hover:text-black transition-all duration-300">
                                    <Instagram size={20} />
                                </a>
                                <a href="https://discordapp.com/users/ayanokouj1nx" className="w-12 h-12 rounded-full bg-theme/10 flex items-center justify-center text-theme hover:bg-lime hover:text-black transition-all duration-300">
                                    <MessageSquare size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── HERO SECTION ─────────────────────────────────── */}
                <section className="min-h-screen bg-theme flex items-center relative overflow-hidden pt-24 pb-12 transition-colors duration-300">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="max-w-5xl">
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-theme leading-tight">
                                <span className="block animate-reveal-up">FULL-STACK</span>
                                <span className="flex items-center gap-2 sm:gap-4 flex-wrap animate-reveal-up" style={{ animationDelay: '100ms' }}>
                                    <span className="inline-flex items-center justify-center border-2 border-theme rounded-lg px-2 py-1 text-lg sm:text-2xl md:text-3xl">
                                        &lt;/&gt;
                                    </span>
                                    <span className="italic font-light">DEVELOPER</span>
                                </span>
                                <span className="flex items-center gap-2 sm:gap-4 flex-wrap animate-reveal-up" style={{ animationDelay: '200ms' }}>
                                    <span className="hidden sm:inline">& DESIGNER</span>
                                    <span className="sm:hidden">& DESIGNER</span>
                                    <span className="hidden sm:flex items-center gap-2">
                                        <span className="w-4 h-4 bg-foreground rounded-full"></span>
                                        <span className="text-theme text-2xl">×</span>
                                        <span className="w-4 h-4 bg-lime rounded-full"></span>
                                    </span>
                                </span>
                            </h1>

                            <div className="mt-8 md:mt-12 flex items-center gap-6 flex-wrap animate-reveal-up" style={{ animationDelay: '300ms' }}>
                                <a href="#contact" className="bg-theme-invert text-theme-invert px-8 py-4 rounded-full font-bold hover:bg-lime hover:text-black transition-all hover:scale-105 active:scale-95 text-sm md:text-base uppercase tracking-widest">
                                    CONTACT ME
                                </a>
                                <div className="flex items-center gap-4 sm:hidden">
                                    <a href="https://facebook.com/NCFMoncada" className="text-theme hover:text-lime transition-all hover:scale-110">
                                        <Facebook size={20} />
                                    </a>
                                    <a href="https://github.com/Ayanokouj1-kun/Ayanokouj1x" className="text-theme hover:text-lime transition-all hover:scale-110">
                                        <Github size={20} />
                                    </a>
                                    <a href="https://www.instagram.com/ncfm_011703" className="text-theme hover:text-lime transition-all hover:scale-110">
                                        <Instagram size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>




                </section>

                <Marquee items={techStack1} />

                {/* ── ABOUT SECTION ────────────────────────────────── */}
                <section id="about" className="bg-theme py-24 transition-colors duration-300 reveal-on-scroll reveal-up px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-6">
                        <h2 className="text-5xl md:text-6xl font-black text-theme mb-12">
                            <span className="text-lime">.</span>about
                        </h2>
                        <div className="flex flex-col lg:flex-row gap-12">
                            <div className="flex-shrink-0">
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border-2 border-theme">
                                        <img src="ayanokouj1x.png" alt="ayanokouj1x" className="object-cover w-full h-full" />
                                    </div>
                                    <div className="flex items-center gap-3 mt-4">
                                        <a href="https://www.facebook.com/NCFMoncada" className="text-theme hover:text-lime transition-all hover:scale-110">
                                            <Facebook size={20} />
                                        </a>
                                        <a href="https://github.com/Ayanokouj1-kun/Ayanokouj1x" className="text-theme hover:text-lime transition-all hover:scale-110">
                                            <Github size={20} />
                                        </a>
                                        <a href="https://www.instagram.com/ncfm_011703" className="text-theme hover:text-lime transition-all hover:scale-110">
                                            <Instagram size={20} />
                                        </a>
                                        <a href="https://discordapp.com/users/ayanokouj1nx" className="text-theme hover:text-lime transition-all hover:scale-110">
                                            <MessageSquare size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row gap-8 text-muted text-lg leading-relaxed">
                                <div className="flex-1">
                                    <p>Hi<span className="text-lime">,</span> I'm <span className="text-theme italic">Ayanokouj1x</span>, 23 years old from <span className="text-theme font-bold">Philippines</span>. A passionate <span className="italic">full-stack developer</span> focused on building <span className="italic">performant, scalable applications</span> across web, mobile, and backend systems.</p>
                                </div>
                                <div className="flex-1">
                                    <p className="justify">As a versatile full-stack developer, I work across multiple technology stacks to build responsive, modern website applications turning ideas into innovation through the power of the internet bringing the impossible to life through code.</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12">
                            <p className="text-2xl text-theme">
                                <span className="font-bold italic">Degree :</span> <span className="underline italic">Bachelor of Science in Computer Science</span>
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── SKILLS SECTION ────────────────────────────────── */}
                <section id="skills" className="bg-theme py-24 transition-colors duration-300 reveal-on-scroll reveal-up px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-6">
                        <h2 className="text-5xl md:text-6xl font-black text-theme mb-12">
                            <span className="text-lime">.</span>skills
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill, i) => (
                                <span key={skill}
                                    className="px-6 py-2 border border-theme rounded-full text-theme text-sm hover:border-lime hover:text-lime transition-all cursor-default hover:scale-105"
                                    style={{ transitionDelay: `${i * 30}ms` }}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                <Marquee items={techStack2} reverse />

                {/* ── PROJECTS SECTION ──────────────────────────────── */}
                <section id="projects" className="bg-theme py-24 transition-colors duration-300 reveal-on-scroll reveal-up px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-6">
                        <h2 className="text-5xl md:text-6xl font-black text-theme mb-12">
                            <span className="text-lime">.</span>Projects
                        </h2>
                        <div className="space-y-8">
                            {projects.map((project, i) => (
                                <div key={i} className="flex flex-col md:flex-row items-center gap-6 py-8 border-b border-theme group">
                                    <div className="w-full md:w-80 h-auto flex-shrink-0 bg-card rounded-lg overflow-hidden">
                                        <MediaWrapper
                                            type={project.video ? 'video' : 'image'}
                                            src={project.video || project.image}
                                            poster={project.image}
                                            className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
                                            onClick={() => project.video && setActiveVideo(project.video)}
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-theme mb-4">{project.title}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="px-4 py-1 border border-theme rounded-full text-theme text-xs hover:border-lime transition-colors">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    {project.link ? (
                                        <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-theme italic text-xl hover:text-lime transition-all group/link">
                                            View <ExternalLink size={20} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                                        </a>
                                    ) : (
                                        project.video && (
                                            <button
                                                onClick={() => setActiveVideo(project.video!)}
                                                className="flex items-center gap-2 text-theme italic text-xl hover:text-lime transition-all group/link"
                                            >
                                                Watch Demo <ExternalLink size={20} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                                            </button>
                                        )
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* ── IOT GALLERY (4x4 GRID) ────────────────── */}
                        <div className="mt-32">
                            <div className="mb-12">
                                <h2 className="text-4xl md:text-5xl font-black text-theme">
                                    IOT<span className="text-lime">.</span>Gallery
                                </h2>
                                <p className="text-muted mt-4 max-w-xl">A compilation of my Internet of Things projects.</p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {iotProjects.map((iot) => (
                                    <div
                                        key={iot.id}
                                        className="group relative aspect-square bg-card rounded-xl overflow-hidden border border-theme/10 cursor-pointer hover:border-lime/50 transition-all duration-500"
                                        onClick={() => setActiveVideo(iot.video)}
                                    >
                                        <MediaWrapper
                                            src={iot.video}
                                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                            <span className="text-white font-bold text-xs uppercase tracking-tighter">Project {(iot.id + 1).toString().padStart(2, '0')}</span>
                                            <p className="text-lime text-[10px] font-medium">{iot.tags.join(" • ")}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* ── EMOTION ROOM SPECIAL SECTION ─────────── */}
                            <div className="mt-24 bg-card/30 rounded-3xl p-8 md:p-12 border border-theme/10 reveal-on-scroll reveal-up">
                                <div className="flex flex-col lg:flex-row gap-12 items-center">
                                    {/* Left: Downloads & Info */}
                                    <div className="flex-1 space-y-8">
                                        <div>
                                            <span className="text-lime font-bold tracking-widest uppercase text-xs">Notable IOT Project</span>
                                            <h3 className="text-3xl md:text-4xl font-black text-theme mt-2 mb-4">
                                                Emotion Room<span className="text-lime">:</span> Smart Response System
                                            </h3>
                                            <p className="text-muted leading-relaxed">
                                                An environment mood detection system that responds to human emotions through ambient lighting and atmospheric adjustments. This project integrates complex sensor arrays with smart home automation.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <a
                                                href={EMOTION_ROOM_PDF}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-4 p-4 rounded-2xl bg-theme/5 border border-theme/10 hover:border-lime/50 transition-all group"
                                            >
                                                <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center text-lime group-hover:bg-lime group-hover:text-black transition-all">
                                                    <FileText size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-theme font-bold text-sm">Project PDF</p>
                                                    <p className="text-muted text-xs">View Document</p>
                                                </div>
                                                <ExternalLink size={16} className="ml-auto text-muted group-hover:text-lime" />
                                            </a>

                                            <a
                                                href={EMOTION_ROOM_CODE}
                                                download="EmotionRoom_ESP32_Code.ino"
                                                className="flex items-center gap-4 p-4 rounded-2xl bg-theme/5 border border-theme/10 hover:border-lime/50 transition-all group"
                                            >
                                                <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center text-lime group-hover:bg-lime group-hover:text-black transition-all">
                                                    <Code2 size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-theme font-bold text-sm">Arduino Code</p>
                                                    <p className="text-muted text-xs">.ino source file</p>
                                                </div>
                                                <Download size={16} className="ml-auto text-muted group-hover:text-lime" />
                                            </a>
                                        </div>
                                    </div>

                                    {/* Right: Large Video Preview */}
                                    <div className="flex-1 w-full lg:w-auto h-auto relative overflow-hidden rounded-2xl bg-black border border-theme/20 shadow-2xl cursor-pointer group"
                                        onClick={() => setActiveVideo(EMOTION_ROOM_VIDEO)}>
                                        <MediaWrapper
                                            src={EMOTION_ROOM_VIDEO}
                                            className="w-full h-auto block opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                                            <div className="w-16 h-16 rounded-full bg-lime flex items-center justify-center text-black scale-75 group-hover:scale-100 transition-transform">
                                                <ExternalLink size={32} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── CONTACT SECTION ───────────────────────────────── */}
                <section id="contact" className="bg-theme py-20 transition-colors duration-300 reveal-on-scroll reveal-up">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-theme leading-tight">
                                <span className="block">LET'S</span>
                                <span className="block text-lime">CONNECT</span>
                            </h2>
                            <div className="flex items-center justify-center gap-6 mt-12 flex-wrap">
                                <a
                                    href="https://mail.google.com/mail/?view=cm&fs=1&to=moncadaneilchristian@gmail.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-8 py-3 border-2 border-lime rounded-full text-theme hover:bg-lime hover:text-black transition-all hover:scale-105 active:scale-95"
                                >
                                    message me thru mail
                                </a>
                                <a
                                    href="mailto:moncadaneilchristian@gmail.com"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setShowDevPopup(true);
                                    }}
                                    className="px-8 py-3 border-2 border-lime rounded-full text-theme hover:bg-lime hover:text-black transition-all hover:scale-105 active:scale-95 cursor-pointer"
                                >
                                    see my credentials
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-12 border-t border-theme">
                            <a href="https://facebook.com/NCFMoncada" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">facebook</span>
                                <Facebook size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                            <a href="https://github.com/Ayanokouj1-kun/Ayanokouj1x" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">github</span>
                                <Github size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                            <a href="https://www.instagram.com/ncfm_011703" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">instagram</span>
                                <Instagram size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                            <a href="https://discordapp.com/users/ayanokouj1nx" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">discord</span>
                                <MessageSquare size={20} className="group-hover:scale-125 transition-transform" />
                            </a>

                            <a href="https://open.spotify.com/user/ayanokouj1" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">spotify</span>
                                <Music size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                            <a href="https://www.roblox.com/users/5116670685/profile" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">roblox</span>
                                <Gamepad2 size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-muted text-sm gap-4">
                            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                                <p>© {new Date().getFullYear()}, ayanokouj1x portfolio</p>
                                <span className="hidden md:block text-theme/20">|</span>
                                <p className="text-lime font-mono">{phTime} <span className="text-[10px] opacity-70">PHT</span></p>
                            </div>
                            <p>Developed and designed by <span className="text-theme"><span className="text-lime">.</span>ayanokouj1x</span></p>
                        </div>
                    </div>
                </section>

                {/* ── STICKY HIRE BADGE ────────────────────────────── */}
                {!badgeDismissed && (
                    <div className="fixed bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:bottom-8 bg-card rounded-2xl md:rounded-full px-4 py-3 flex items-center gap-3 md:gap-4 shadow-lg z-40 border border-theme transition-all duration-300 animate-reveal-up">
                        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                            <img src="ayanokouj1x.png" alt="ayanokouj1x" className="object-cover w-full h-full" />
                        </div>
                        <div className="text-theme flex-1 min-w-0">
                            <p className="font-bold text-sm truncate">ayanokouj1x is available for hire</p>
                            <p className="text-xs text-muted hidden sm:block">Availability: Within the next few weeks</p>
                        </div>
                        <a href="#contact" className="bg-lime text-black px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold hover:opacity-90 transition-all hover:scale-105 flex-shrink-0">
                            Hire
                        </a>
                        <button
                            onClick={() => setBadgeDismissed(true)}
                            className="text-muted hover:text-theme transition-colors flex-shrink-0"
                            aria-label="Dismiss Badge"
                        >
                            <X size={20} />
                        </button>
                    </div>
                )}

            </main>

            {/* ── VIDEO MODAL ───────────────────────────────────── */}
            {activeVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300"
                    onClick={() => setActiveVideo(null)}
                >
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-xl"></div>
                    <div
                        className="relative max-w-[95vw] bg-black/50 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setActiveVideo(null)}
                            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-all"
                        >
                            <X size={24} />
                        </button>
                        <MediaWrapper
                            src={activeVideo}
                            controls={true}
                            className="max-w-full max-h-[85vh] block mx-auto"
                        />
                    </div>
                </div>
            )}

            {/* ── DEVELOPMENT POPUP ─────────────────────────────── */}
            {showDevPopup && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300"
                        onClick={() => setShowDevPopup(false)}
                    ></div>
                    <div className="relative bg-card border border-lime/30 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center animate-in zoom-in-95 duration-300 ease-out">
                        <div className="w-20 h-20 bg-lime/10 rounded-full flex items-center justify-center mx-auto mb-6 text-lime animate-bounce">
                            <Construction size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-theme mb-2 italic">Whoops<span className="text-lime">!</span></h3>
                        <p className="text-muted mb-8 leading-relaxed">
                            My credentials page is currently <span className="text-theme font-bold">under development</span> to ensure you get the best experience possible.
                        </p>
                        <button
                            onClick={() => setShowDevPopup(false)}
                            className="w-full bg-lime text-black py-4 rounded-xl font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group"
                        >
                            Got it! <Rocket size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>
            )}


        </div>
    );
}
