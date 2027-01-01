import React, { useState, useEffect, useRef } from "react";
import { Github, Facebook, Moon, Sun, ArrowDown, ArrowUp, ExternalLink, Menu, X, Loader2, Download, FileText, Code2, Construction, Rocket, Instagram, ChevronLeft, ChevronRight } from "lucide-react";
// ── Videos served from /public/videos (not bundled by Vite) ──────────────────
const SFACILITY_VIDEO = "/videos/sfacilityDEMO.webm";
const EGG_CANDLING_VIDEO = "/videos/EggCandlingDEMO.webm";
const BAT_VIDEO = "/videos/BatSystemDEMO.webm";
const DICT_VIDEO = "/videos/DICTSystemDEMO.webm";
const SDA_VIDEO = "/videos/SDAWebDEMO.webm";
const PYQUIZ_VIDEO = "/videos/PyQUIZGAMEDEMO.webm";
const SCHOOL_FIGHTER_VIDEO = "/videos/SchoolFighterDEMO.webm";
const BOOKHAVEN_VIDEO = "/videos/BookHavenDEMO.webm";
const MABS_GPT_VIDEO = "/videos/MabsGPTDEMO.webm";
const ANIME_DB_VIDEO = "/videos/AnimeDBDEMO.webm";
const SPOTIFY_DB_VIDEO = "/videos/SpotifyDBScrapeDEMO.webm";
const M2N2_VIDEO = "/videos/M2N2DEMO.webm";
const CRUD_VIDEO = "/videos/CRUDDEMO.webm";
const JKSHOP_VIDEO = "/videos/JKShopDEMO.webm";
const POS_VIDEO = "/videos/POSDEMO.webm";
const QUIZIO_VIDEO = "/videos/QuizIODEMO.webm";
const HEARTCHAIN_VIDEO = "/videos/heartchainDEMO.webm";
const ANONYSEUM_VIDEO = "/videos/anonyseumDEMO.webm";
const SUPERNOVA_VIDEO = "/videos/supernovaDEMO.webm";
const BHAWS_VIDEO = "/videos/bhawsDEMO.webm";
const SMARTDROP_VIDEO = "/videos/SMARTDROPDEMO.webm";
const MAPAMURA_VIDEO = "/videos/mapamuraDEMO.webm";


import PORTFOLIO_IMG from "../assets/projects/portfolio.png";

import EMOTION_ROOM_PDF from "../assets/pdf/CT 103_Emotion Room - Environment Mood Detection and Smart Response System.pdf";
import RESUME_PDF from "../assets/pdf/MONCADA, NEIL CHRISTIAN, F..pdf";
import EMOTION_ROOM_CODE from "../assets/ino/EmotionRoomCODECT3.ino?url";

import CANVA_01 from "../assets/canva/canva01.jpg";
import CANVA_02 from "../assets/canva/canva02.jpg";
import CANVA_03 from "../assets/canva/canva03.jpg";
import CANVA_04 from "../assets/canva/canva04.jpg";
import CANVA_05 from "../assets/canva/canva05.jpg";
import CANVA_06 from "../assets/canva/canva06.jpg";
import CANVA_07 from "../assets/canva/canva07.webp";
import CANVA_08 from "../assets/canva/canva08.webp";
import CANVA_09 from "../assets/canva/canva09.webp";
import CANVA_10 from "../assets/canva/canva10.webp";

import PS_01 from "../assets/photoshop/Photo_Manipulation01.jpg";
import PS_02 from "../assets/photoshop/Photo_Manipulation02.jpg";
import PS_03 from "../assets/photoshop/Photo_Manipulation03.jpg";
import PS_04 from "../assets/photoshop/Photo_Manipulation04.jpg";
import PS_05 from "../assets/photoshop/Photo_Manipulation05.webp";
import PS_06_PORTRAIT from "../assets/photoshop/Photo_Manipulation06_portrait.webp";

/* ─── CUSTOM ICONS ────────────────────────────────────────── */

const DiscordIcon = ({ size = 20, className, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.23 10.23 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.196.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.078.078 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
);


const SpotifyIcon = ({ size = 20, className, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.51 17.3c-.22.36-.67.47-1.03.25-2.82-1.72-6.37-2.12-10.56-1.16-.41.09-.82-.16-.91-.56-.09-.41.16-.82.57-.91 4.61-1.06 8.52-.61 11.69 1.34.36.21.47.67.24 1.04zm1.48-3.26c-.27.44-.84.58-1.28.31-3.23-1.99-8.16-2.56-11.97-1.4-.49.15-1.01-.12-1.16-.61-.15-.49.12-1.02.61-1.17 4.36-1.32 9.81-.69 13.5 1.59.44.27.58.84.3 1.28zm.13-3.4c-3.88-2.31-10.28-2.52-13.98-1.39-.59.18-1.23-.16-1.41-.75-.18-.59.16-1.23.75-1.41 4.31-1.31 11.39-1.06 15.9 1.79.53.31.71 1.01.39 1.54-.31.54-1.01.71-1.55.42z" />
    </svg>
);


const RobloxIcon = ({ size = 20, className, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
        <path fillRule="evenodd" d="M19 3L4 6L7 21L22 18L19 3ZM15.4 8.4L16.6 14.4L10.6 15.6L9.4 9.6L15.4 8.4Z" />
    </svg>
);



/* ─── DATA ─────────────────────────────────────────────────── */

const techStack1 = ["React", "React Native", "Svelte", "TypeScript", "JavaScript", "PHP", "Python", "HTML", "CSS"];
const techStack2 = ["Vite", "TanStack Start", "Tailwind CSS", "Supabase", "Mapbox GL JS", "TensorFlow Lite", "FastAPI", "ESP32"];

const projects = [
    {
        title: "Ayanokouj1x — Personal Portfolio",
        description: "My personal portfolio for presenting selected software projects, technical skills, and the work behind them.",
        category: "Personal",
        status: "Portfolio",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
        image: PORTFOLIO_IMG, video: null, mediaFit: "cover",
        live: "https://ayanokouj1x.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/Ayanokouj1xPortfolio",
        featured: true,
    },
    {
        title: "MapaMura",
        description: "A location-based platform that helps people compare prices, find nearby stores, and discover affordable products and services through community-updated information.",
        category: "Startup · Web App",
        status: "Startup winner · 2026",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Mapbox GL JS"],
        image: "placeholder.svg", video: MAPAMURA_VIDEO, mediaFit: "cover",
        live: "https://mapamura.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/MapaMura",
        featured: true,
    },
    {
        title: "SmartDrop",
        description: "A role-based booking platform connecting customers, branch administrators, drivers, and superadmins. Users can set pickup and drop-off points, schedule bookings, view fares, and follow ride or delivery progress.",
        category: "Booking · Web App",
        status: "Live demo",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Mapbox GL JS"],
        image: "placeholder.svg", video: SMARTDROP_VIDEO, mediaFit: "cover",
        live: "https://smartdrop-sigma.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/SmartDrop",
        featured: true,
    },
    {
        title: "BHaws",
        description: "A full-stack boarding house management system for tenant registration, room management, payment tracking, occupancy monitoring, and reports.",
        category: "Management System",
        status: "Live demo",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
        image: "placeholder.svg", video: BHAWS_VIDEO, mediaFit: "cover",
        live: "https://bhaws.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/BHaws",
        featured: true,
    },
    {
        title: "Supernova",
        description: "An interactive, physics-driven space simulation that explores gravity, planetary motion, and supernova-style explosions in a virtual universe.",
        category: "Simulation · Creative Coding",
        status: "Interactive experiment",
        tags: ["JavaScript", "Vite", "Canvas API", "dat.GUI", "HTML", "CSS"],
        image: "placeholder.svg", video: SUPERNOVA_VIDEO, mediaFit: "cover",
        live: "https://supernova-murex.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/Supernova",
        featured: false,
    },
    {
        title: "HeartChain",
        description: "A virtual letter experience for expressing affection through personalized digital love letters.",
        category: "Web Experience",
        status: "Live demo",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Framer Motion"],
        image: "placeholder.svg", video: HEARTCHAIN_VIDEO, mediaFit: "cover",
        live: "https://heartchain-gamma.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/HeartChain",
        featured: false,
    },
    {
        title: "AnonySeum",
        description: "An interactive digital museum concept where people can anonymously share, explore, and preserve stories, experiences, and historical artifacts.",
        category: "Community · Web App",
        status: "Live demo",
        tags: ["Svelte", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
        image: "placeholder.svg", video: ANONYSEUM_VIDEO, mediaFit: "cover",
        live: "https://anonyseum.vercel.app/",
        source: "https://github.com/Ayanokouj1-kun/AnonySeum",
        featured: false,
    },
    {
        title: "Candlix",
        description: "An offline-first egg-candling mobile app that classifies duck eggs as Balut, Penoy, or Baog, and flags invalid images as Unclassified. It runs MobileNetV3Small on-device and stores records and photos locally. The repository reports 95.64% accuracy on its 527-image held-out test set.",
        category: "AI · Mobile App",
        status: "Research project",
        tags: ["Expo", "React Native", "TypeScript", "MobileNetV3Small", "TensorFlow Lite", "SQLite", "FastAPI (web testing)"],
        image: "placeholder.svg", video: EGG_CANDLING_VIDEO, mediaFit: "contain",
        live: null,
        source: "https://github.com/Ayanokouj1-kun/EggCandling-Based-Balut-Penoy-and-Baog-Egg-Classification-System-Using-MobileNetV3-Transfer-Learning",
        featured: true,
    },
    {
        title: "SFacility",
        description: "A campus maintenance demo for reporting facility problems, assigning repair work, and tracking tasks through resolution. Its technician matching ranks personnel using skills, availability, workload, location, and past resolutions.",
        category: "Campus · Management System",
        status: "Live demo",
        tags: ["React 19", "TypeScript", "TanStack Start", "Tailwind CSS v4", "Radix UI", "Recharts"],
        image: "placeholder.svg", video: SFACILITY_VIDEO, mediaFit: "cover",
        live: "https://sfacility.vercel.app",
        source: "https://github.com/Ayanokouj1-kun/SFacility",
        featured: true,
    },
    {
        title: "BAT — Anti-Counterfeit Tracking",
        description: "A product tracking and verification system combining blockchain concepts, ECDSA digital signatures, and QR-code authentication to help detect counterfeit products and support supply-chain integrity.",
        category: "Blockchain · Security",
        status: "Academic project",
        tags: ["PHP", "MySQL", "JavaScript", "Solidity", "ECDSA", "QR Code"],
        image: "placeholder.svg", video: BAT_VIDEO, mediaFit: "cover",
        live: null,
        source: "https://github.com/Ayanokouj1-kun/BATSystem",
        featured: false,
    },
    {
        title: "DICT Provincial Activity Report System",
        description: "A web-based system for creating, managing, and printing provincial activity reports, with authentication, report editing, photo documentation, draft and submission workflows, and printable output.",
        category: "Government · Web System",
        status: "Academic project",
        tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
        image: "placeholder.svg", video: DICT_VIDEO, mediaFit: "cover",
        live: null,
        source: "https://github.com/Ayanokouj1-kun/DICT-Ereport",
        featured: false,
    },
    {
        title: "Python Quiz Game",
        description: "A desktop quiz game built with Python and Tkinter.",
        category: "Desktop App",
        status: "Project demo",
        tags: ["Python", "Tkinter"],
        image: "placeholder.svg", video: PYQUIZ_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "Seventh-day Adventist Website",
        description: "A website project for a Seventh-day Adventist community. The portfolio currently marks this project as under development.",
        category: "Website",
        status: "Under development",
        tags: ["HTML", "CSS"],
        image: "placeholder.svg", video: SDA_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "School Fighter",
        description: "An educational parody game with school-themed characters, humorous scenarios, and action-focused gameplay.",
        category: "Game",
        status: "Project demo",
        tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: SCHOOL_FIGHTER_VIDEO, mediaFit: "cover",
        live: null,
        source: "https://github.com/Ayanokouj1-kun/SchoolFighter",
        featured: false,
    },
    {
        title: "BookHaven",
        description: "An online bookshop project built with React and standard web technologies.",
        category: "E-commerce · Web App",
        status: "Project demo",
        tags: ["React", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: BOOKHAVEN_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "MabsGPT",
        description: "A personal AI chatbot project built with Python.",
        category: "AI · Python",
        status: "Project demo",
        tags: ["Python"],
        image: "placeholder.svg", video: MABS_GPT_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "Anime Local Database",
        description: "A Python project for working with a locally maintained anime database.",
        category: "Python · Database",
        status: "Project demo",
        tags: ["Python"],
        image: "placeholder.svg", video: ANIME_DB_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "Spotify DB Scrape",
        description: "A Python project focused on collecting Spotify-related data. The portfolio currently marks it as under development.",
        category: "Python · Data",
        status: "Under development",
        tags: ["Python"],
        image: "placeholder.svg", video: SPOTIFY_DB_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "M2N2 BikeShop",
        description: "An e-commerce bike shop project with payment integration.",
        category: "E-commerce · Web App",
        status: "Project demo",
        tags: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: M2N2_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "CRUD Application",
        description: "A PHP and MySQL project demonstrating the core create, read, update, and delete operations.",
        category: "Web App · Database",
        status: "Project demo",
        tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: CRUD_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "JKShop",
        description: "An e-commerce website project built with PHP, MySQL, and Bootstrap.",
        category: "E-commerce · Web App",
        status: "Project demo",
        tags: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: JKSHOP_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "Point of Sale System",
        description: "A point-of-sale system project built with PHP, MySQL, and JavaScript.",
        category: "Business · Web System",
        status: "Project demo",
        tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: POS_VIDEO, mediaFit: "cover",
        live: null, source: null, featured: false,
    },
    {
        title: "Quiz.IO",
        description: "A quiz platform with different categories, designed for learners to take quizzes and track their progress.",
        category: "Education · Web App",
        status: "Project demo",
        tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        image: "placeholder.svg", video: QUIZIO_VIDEO, mediaFit: "cover",
        live: null,
        source: "https://github.com/Ayanokouj1-kun/Quiz.io",
        featured: false,
    },
];

const skills = [
    "React", "React Native", "Svelte", "TypeScript", "JavaScript", "HTML", "CSS",
    "Tailwind CSS", "Vite", "Node.js", "TanStack Start", "TanStack Router", "TanStack Query",
    "Radix UI", "Recharts", "Vitest", "Supabase", "Mapbox GL JS", "Expo",
    "FastAPI", "Python", "TensorFlow", "TensorFlow Lite", "Keras", "MobileNetV3",
    "OpenCV", "scikit-learn", "NumPy", "Pillow", "SQLite", "PHP", "MySQL",
    "Bootstrap", "Tkinter", "Solidity", "ECDSA", "QR Code", "ESP32", "Blynk IoT",
    "Framer Motion", "Canva", "Adobe Photoshop", "Vercel"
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
    const [isInView, setIsInView] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    // Defer video requests until the media is near the viewport.
    useEffect(() => {
        if (type !== 'video' || controls || !wrapperRef.current) {
            setIsInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { rootMargin: '250px 0px', threshold: 0.01 }
        );
        observer.observe(wrapperRef.current);
        return () => observer.disconnect();
    }, [type, controls]);

    // Respect the visitor's reduced-motion accessibility preference.
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
        updatePreference();
        mediaQuery.addEventListener?.('change', updatePreference);
        return () => mediaQuery.removeEventListener?.('change', updatePreference);
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (!isInView || prefersReducedMotion) {
            video.pause();
        } else if (!controls) {
            const playPromise = video.play();
            playPromise?.catch(() => {
                // Autoplay can be blocked by browser or device settings.
            });
        }
    }, [isInView, prefersReducedMotion, controls]);

    return (
        <div
            ref={wrapperRef}
            className={`relative h-full w-full overflow-hidden ${onClick ? 'cursor-pointer' : ''}`}
            onClick={onClick}
        >
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-theme/10 backdrop-blur-[2px] z-[5]">
                    <Loader2 size={24} className="text-lime animate-spin opacity-40" />
                </div>
            )}
            {type === 'video' ? (
                <video
                    ref={videoRef}
                    poster={poster}
                    autoPlay={!controls && isInView && !prefersReducedMotion}
                    muted={!controls}
                    loop
                    playsInline
                    preload={controls ? 'metadata' : 'none'}
                    controls={controls}
                    controlsList="nodownload"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
                    onLoadedData={() => setIsLoading(false)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`${className} pointer-events-none select-none ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}
                >
                    {(!controls && !isInView) ? null : <source src={src} type="video/webm" />}
                </video>
            ) : (
                <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setIsLoading(false)}
                    className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}
                />
            )}
        </div>
    );
};

const CarouselArtwork = ({ art, onImageClick }: { art: any, onImageClick: (src: string) => void }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === 0 ? art.images.length - 1 : prev - 1));
    };

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev === art.images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div
            className="group relative bg-card rounded-xl overflow-hidden border border-theme/10 cursor-pointer hover:border-lime/50 transition-all duration-500 break-inside-avoid"
            onClick={() => onImageClick(art.images[currentIndex])}
        >
            <MediaWrapper
                type="image"
                src={art.images[currentIndex]}
                className="w-full h-auto object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />

            {/* Navigation Arrows */}
            <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1 md:p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-lime hover:text-black z-20"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 md:p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-lime hover:text-black z-20"
            >
                <ChevronRight size={20} />
            </button>

            {/* Pagination Dots */}
            <div className="absolute top-4 right-4 flex gap-1 z-20 opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md">
                {art.images.map((_: any, i: number) => (
                    <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentIndex ? 'bg-lime' : 'bg-white/50'}`} />
                ))}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 pointer-events-none z-10">
                <span className="text-white font-bold text-xs uppercase tracking-tighter">{art.title}</span>
                <p className="text-lime text-[10px] font-medium">{art.tags.join(" • ")}</p>
            </div>
        </div>
    );
};


const GlitchText = ({ text }: { text: string }) => {
    const [isGlitching, setIsGlitching] = useState(false);
    const intervalRef = useRef<number>(0);
    const [offsets, setOffsets] = useState<{ x: number; y: number; opacity: number }[]>(
        text.split('').map(() => ({ x: 0, y: 0, opacity: 1 }))
    );
    const [clipPaths, setClipPaths] = useState<string[]>([]);

    const startGlitch = () => {
        setIsGlitching(true);

        intervalRef.current = window.setInterval(() => {
            // Subtle jitter
            setOffsets(
                text.split('').map(() => ({
                    x: (Math.random() - 0.5) * 3,
                    y: (Math.random() - 0.5) * 1,
                    opacity: Math.random() > 0.08 ? 1 : 0.8,
                }))
            );

            // chaotic clip-path slices
            const sliceCount = 3 + Math.floor(Math.random() * 4);
            const newClips: string[] = [];
            for (let s = 0; s < sliceCount; s++) {
                const y1 = Math.random() * 100;
                const h = 2 + Math.random() * 15;
                newClips.push(`polygon(0% ${y1}%, 100% ${y1}%, 100% ${y1 + h}%, 0% ${y1 + h}%)`);
            }
            setClipPaths(newClips);
        }, 65);
    };

    const stopGlitch = () => {
        clearInterval(intervalRef.current);
        setIsGlitching(false);
        setOffsets(text.split('').map(() => ({ x: 0, y: 0, opacity: 1 })));
        setClipPaths([]);
    };

    useEffect(() => {
        return () => clearInterval(intervalRef.current);
    }, []);

    return (
        <span
            onMouseEnter={startGlitch}
            onMouseLeave={stopGlitch}
            className="glitch-text-wrapper"
            data-text={text}
        >
            {/* Base layer - jittering characters */}
            <span className="glitch-text-base">
                {text.split('').map((char, i) => (
                    <span
                        key={i}
                        className="glitch-char"
                        style={{
                            transform: `translate(${offsets[i]?.x || 0}px, ${offsets[i]?.y || 0}px)`,
                            opacity: offsets[i]?.opacity ?? 1,
                            transition: isGlitching ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s'
                        }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </span>
                ))}
            </span>

            {/* RGB layers */}
            {['magenta', 'cyan', 'lime'].map((color) => (
                <span
                    key={color}
                    className={`glitch-layer glitch-layer-${color} ${isGlitching ? 'active' : ''}`}
                    aria-hidden="true"
                >
                    {clipPaths.map((clip, i) => (
                        <span key={i} className="glitch-slice" style={{ clipPath: clip }}>
                            {text}
                        </span>
                    ))}
                </span>
            ))}

            {isGlitching && <span className="glitch-scanlines" aria-hidden="true"></span>}
        </span>
    );
};

const ScrambleText = ({ text, duration = 1500 }: { text: string; duration?: number }) => {
    const [displayText, setDisplayText] = useState(text);
    const chars = "abcdefghijklmnopqrstuvwxyz";
    const [isAnimating, setIsAnimating] = useState(false);
    const frameRef = useRef<number>(0);

    const scramble = () => {
        if (isAnimating) return;
        setIsAnimating(true);

        const startTime = Date.now();

        const update = () => {
            const now = Date.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Stay scrambled for 60% of the duration, then reveal linearly
            const revealStart = 0.6;
            let revealedIndices = 0;
            if (progress > revealStart) {
                const revealProgress = (progress - revealStart) / (1 - revealStart);
                revealedIndices = Math.floor(revealProgress * text.length);
            }

            const result = text.split("").map((char, index) => {
                if (char === " ") return " ";
                if (index < revealedIndices || progress === 1) {
                    return text[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            }).join("");

            setDisplayText(result);

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(update);
            } else {
                setIsAnimating(false);
            }
        };

        frameRef.current = requestAnimationFrame(update);
    };

    const reset = () => {
        cancelAnimationFrame(frameRef.current);
        setDisplayText(text);
        setIsAnimating(false);
    };

    useEffect(() => {
        return () => cancelAnimationFrame(frameRef.current);
    }, []);

    return (
        <span
            onMouseEnter={scramble}
            onMouseLeave={reset}
            className="relative inline-block cursor-pointer"
        >
            <span className="invisible whitespace-pre">{text}</span>
            <span className="absolute inset-0 whitespace-pre">{displayText}</span>
        </span>
    );
};

/* ─── MAIN ──────────────────────────────────────────────────── */

export default function Index() {
    const [viewerCount, setViewerCount] = useState<number | null>(null);
        const [isDarkMode, setIsDarkMode] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [badgeDismissed, setBadgeDismissed] = useState(false);
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const [activeImage, setActiveImage] = useState<string | null>(null);
    const [showDevPopup, setShowDevPopup] = useState(false);
    const [phTime, setPhTime] = useState("");

    useEffect(() => {
        const fetchPageVisits = async () => {
            try {
                // CounterAPI's legacy v1 endpoint was retired in August 2026.
                // This public endpoint increments the portfolio page-view counter.
                const response = await fetch(
                    "https://counterapi.com/api/ayanokouj1x.vercel.app/view/portfolio",
                    { cache: "no-store" }
                );
                if (!response.ok) throw new Error(`Visit counter request failed (${response.status})`);
                const data: { value?: number } = await response.json();
                if (typeof data.value !== "number" || !Number.isFinite(data.value)) {
                    throw new Error("Visit counter returned an invalid value");
                }
                setViewerCount(data.value);
            } catch (error) {
                console.error("Unable to load the page visit count:", error);
                setViewerCount(null);
            }
        };

        fetchPageVisits();
    }, []);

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

    // No longer using scroll reveal animations as per user request for instant visibility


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
                            <a href="/" className="text-theme text-lg md:text-xl font-bold flex items-center gap-1 relative z-[60]">
                                <span className="text-lime">.</span>
                                <GlitchText text="Ayanokouj1x" />
                            </a>

                            <nav className="hidden md:flex items-center gap-1 bg-theme/10 rounded-full px-2 py-1">
                                {["about", "skills", "projects", "contact"].map((link, i) => (
                                    <a
                                        key={link}
                                        href={`#${link}`}
                                        className="relative px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 text-muted hover:text-theme hover:bg-theme/10 active:scale-95"
                                    >
                                        <ScrambleText text={link} duration={1500} />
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
                                            <ScrambleText text={item.label} duration={1500} />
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
                                    <DiscordIcon size={20} />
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
                                <span className="block animate-reveal-up">FULL STACK</span>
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

                        </div>
                    </div>
                </section>

                <Marquee items={techStack1} />

                {/* ── ABOUT SECTION ────────────────────────────────── */}
                <section id="about" className="bg-theme py-24 transition-colors duration-300 px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-6">
                        <h2 className="text-5xl md:text-6xl font-black text-theme mb-12">
                            <span className="text-lime">.</span>About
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
                                            <DiscordIcon size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row gap-8 text-muted text-lg leading-relaxed">
                                <div className="flex-1">
                                    <p>Hi<span className="text-lime">,</span> I'm <span className="text-theme italic">Neil Christian Moncada</span>, a Full Stack Developer and Designer from <span className="text-theme font-bold">Aklan, Philippines</span>. I build web applications, software projects, and digital experiences using different technologies depending on each project's needs.</p>
                                </div>
                                <div className="flex-1">
                                    <p className="justify">I build web and mobile applications, software systems, and machine-learning projects. I choose tools and technologies based on each project’s requirements.</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12">
                            <p className="text-2xl text-theme">
                                <span className="font-bold italic">Program :</span> <span className="underline italic">Bachelor of Science in Computer Science</span>
                            </p>
                        </div>
                    </div>
                </section>

                {/* ── SKILLS SECTION ────────────────────────────────── */}
                <section id="skills" className="bg-theme py-24 transition-colors duration-300 px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-6">
                        <h2 className="text-5xl md:text-6xl font-black text-theme mb-4">
                            <span className="text-lime">.</span>Tools &amp; Technologies
                        </h2>
                        <p className="text-muted text-base md:text-lg mb-12 max-w-3xl">
                            Technologies and tools used across the projects featured in this portfolio. The list is combined across projects; it does not mean every tool was used in every project or indicate a proficiency rating.
                        </p>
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
                <section id="projects" className="bg-theme py-20 md:py-28 transition-colors duration-300 px-4 sm:px-6 overflow-hidden" style={{ contain: 'paint' }}>
                    <div className="container mx-auto px-0 sm:px-2">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 md:mb-14">
                            <div>
                                <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-lime font-semibold mb-4">Selected work · 23 projects</p>
                                <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-theme leading-[0.95] tracking-tight">
                                    <span className="text-lime">.</span>Projects
                                </h2>
                            </div>
                            <p className="max-w-md text-sm md:text-base leading-7 text-muted">
                                A collection of systems, experiments, and digital experiences — built to solve problems, explore ideas, and keep learning.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-4 md:gap-5">
                            {projects.map((project, i) => (
                                <article
                                    key={project.title}
                                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[26px] md:rounded-[30px] border border-theme/10 bg-card transition-all duration-500 hover:-translate-y-1 hover:border-lime/50 hover:shadow-[0_24px_70px_rgba(0,0,0,0.16)] ${i === 0 ? "xl:col-span-7" : i === 1 ? "xl:col-span-5" : i === 2 ? "xl:col-span-5" : i === 3 ? "xl:col-span-7" : "xl:col-span-4"}`}
                                >
                                    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-[#10110f] ${project.mediaFit === "contain" ? "flex items-center justify-center" : ""}`}>
                                        <MediaWrapper
                                            type={project.video ? "video" : "image"}
                                            src={project.video || project.image}
                                            poster={project.image}
                                            className={`h-full w-full ${project.mediaFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.035]`}
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/20" />
                                        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                                            {project.featured && (
                                                <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                                                    Selected
                                                </span>
                                            )}
                                            <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-md">
                                                {project.category}
                                            </span>
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">PROJECT {String(i + 1).padStart(2, "0")}</span>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">{project.status}</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-7">
                                        <div className="mb-3 flex items-start justify-between gap-3">
                                            <h3 className="text-xl sm:text-2xl md:text-[26px] font-bold leading-tight tracking-tight text-theme">{project.title}</h3>
                                            <span className="mt-1 shrink-0 text-xs font-mono text-muted/70">{String(i + 1).padStart(2, "0")}</span>
                                        </div>
                                        <p className="text-sm leading-6 text-muted md:text-[15px] md:leading-7">{project.description}</p>

                                        <div className="mt-auto pt-6">
                                            <div className="flex flex-wrap gap-2">
                                                {project.tags.map(tag => (
                                                    <span key={tag} className="rounded-full border border-theme/10 bg-theme/40 px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-wide text-muted">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            {(project.live || project.source) && (
                                                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-theme/10 pt-4">
                                                    {project.live && (
                                                        <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-transform hover:scale-[1.03]">
                                                            Live project <ExternalLink size={14} />
                                                        </a>
                                                    )}
                                                    {project.source && (
                                                        <a href={project.source} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-theme/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-theme transition-colors hover:border-lime hover:text-lime">
                                                            Source code <Github size={14} />
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CONTACT SECTION ───────────────────────────────── */}
                <section id="contact" className="bg-theme py-20 transition-colors duration-300">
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
                                    href={RESUME_PDF}
                                    target="_blank"
                                    rel="noreferrer"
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
                                <DiscordIcon size={20} className="group-hover:scale-125 transition-transform" />
                            </a>

                            <a href="https://open.spotify.com/user/ayanokouj1" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">spotify</span>
                                <SpotifyIcon size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                            <a href="https://www.roblox.com/users/5116670685/profile" target="_blank" rel="noreferrer" className="flex items-center justify-between py-4 border-b border-theme text-theme hover:text-lime transition-all group">
                                <span className="text-sm">roblox</span>
                                <RobloxIcon size={20} className="group-hover:scale-125 transition-transform" />
                            </a>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-muted text-sm gap-4">
                            <div className="flex flex-col items-center md:items-start gap-2">
                                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                                    <p>© {new Date().getFullYear()}, ayanokouj1x portfolio</p>
                                    <span className="hidden md:block text-theme/20">|</span>
                                    <p className="text-lime font-mono">{phTime} <span className="text-[10px] opacity-70">PHT</span></p>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-widest font-bold text-muted mt-1">
                                    <span>Philippines local time</span>
                                    <span aria-hidden="true">•</span>
                                    <span>Page visits: {viewerCount === null ? "Unavailable" : viewerCount.toLocaleString()}</span>
                                </div>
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
                            <p className="font-bold text-sm truncate">Have a project in mind?</p>
                            <p className="text-xs text-muted hidden sm:block">Get in touch to discuss a collaboration.</p>
                        </div>
                        <a href="#contact" className="bg-lime text-black px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold hover:opacity-90 transition-all hover:scale-105 flex-shrink-0">
                            Contact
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

            {/* ── IMAGE MODAL ───────────────────────────────────── */}
            {activeImage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300"
                    onClick={() => setActiveImage(null)}
                >
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-xl"></div>
                    <div
                        className="relative max-w-[95vw] max-h-[95vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setActiveImage(null)}
                            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-all"
                        >
                            <X size={24} />
                        </button>
                        <img
                            src={activeImage}
                            alt="Expanded content"
                            className="max-w-full max-h-[95vh] object-contain block mx-auto"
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
