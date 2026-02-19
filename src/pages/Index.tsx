import { useState } from "react";
import { Github, Facebook, Mail, Phone, ExternalLink, Sun, Moon, MapPin, GraduationCap, Code2 } from "lucide-react";
import profileImg from "@/assets/profile-placeholder.jpg";
import projectImg from "@/assets/project-placeholder.jpg";

const skills = {
  languages: ["C++", "Rust", "JavaScript", "TypeScript", "Go", "Python", "PHP", "Swift", "Dart"],
  frontend: ["React", "Next.js", "Angular", "Vue.js", "Tailwind CSS", "React Native", "Expo", "Flutter"],
  backend: ["Node.js", "Express.js", "FastAPI", "Laravel", "TensorFlow", "PyTorch"],
  database: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "GraphQL", "Docker", "AWS", "Git"],
};

const techStack1 = ["React", "Next.js", "TypeScript", "Rust", "Go", "Python", "Node.js", "TensorFlow"];
const techStack2 = ["C++", "Flutter", "PostgreSQL", "MongoDB", "Docker", "AWS", "GraphQL", "FastAPI"];

const projects = [
  {
    title: "Stealth Scrapper",
    tags: ["MongoDB", "NextJS", "Python"],
    image: projectImg,
    link: "https://stealthscrapper.vercel.app/",
  },
  {
    title: "AniFlick - Free Anime Movie Streaming Site",
    tags: ["NextJS", "Tailwind CSS", "Supabase"],
    image: projectImg,
    link: "https://aniflick-iota.vercel.app/",
  },
  {
    title: "My Portfolio",
    tags: ["CSS", "Next.js", "Tailwind"],
    image: projectImg,
    link: "#",
  },
  {
    title: "EJK Tracker - Philippines | BetterGOV",
    tags: ["NextJS", "Python", "Tailwind"],
    image: projectImg,
    link: "https://ejk.bettergov.ph/",
  },
  {
    title: "SAMPinas | Custom SAMP CLIENT",
    tags: ["Rust", "React", "Tailwind"],
    image: projectImg,
    link: "https://github.com/Channdev/SAMPinas",
  },
];

const stats = [
  { label: "Projects Built", value: "20+" },
  { label: "Years of Experience", value: "3+" },
  { label: "Technologies", value: "30+" },
];

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border py-3">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {doubled.map((item, i) => (
          <span key={i} className="mx-6 text-sm font-medium text-muted-foreground whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Index() {
  const [light, setLight] = useState(false);
  const [badgeDismissed, setBadgeDismissed] = useState(false);

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-300 ${light ? "light-mode" : ""}`}>
      {/* Navbar */}
      <nav
        style={{
          background: "hsl(var(--nav-bg))",
          borderColor: "hsl(var(--nav-border))",
        }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full border backdrop-blur-md w-[90%] max-w-3xl transition-colors duration-300"
      >
        <a href="#" className="font-bold text-foreground tracking-tight">
          <span className="text-green">.</span>yourname
        </a>
        <div className="flex items-center gap-6 text-sm font-medium" style={{ color: "hsl(var(--nav-text))" }}>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="mailto:your@email.com"
            className="text-sm font-medium hover:text-foreground transition-colors hidden md:block"
            style={{ color: "hsl(var(--nav-text))" }}
          >
            your@email.com
          </a>
          <button
            onClick={() => setLight(!light)}
            className="p-2 rounded-full border border-border text-muted-foreground hover:text-green hover:border-green transition-all duration-200"
            aria-label="Toggle theme"
          >
            {light ? <Moon size={14} /> : <Sun size={14} />}
          </button>
        </div>
      </nav>

      {/* Social sidebar */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-green transition-colors">
          <Facebook size={18} />
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-green transition-colors">
          <Github size={18} />
        </a>
      </div>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 pt-20">
        <div className="max-w-5xl">
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter uppercase">
            <div>FULL-STACK</div>
            <div className="flex items-center gap-4">
              <span className="border-2 border-foreground rounded-lg px-3 py-1 text-[clamp(1rem,3vw,2.5rem)] font-mono font-bold leading-none">
                &lt;/&gt;
              </span>
              <span className="italic font-black">DEVELOPER</span>
            </div>
            <div className="flex items-center gap-4">
              <span>& DESIGNER</span>
              <span className="flex items-center gap-1 text-[clamp(0.8rem,2vw,1.5rem)]">
                <span className="inline-block w-3 h-3 rounded-full bg-green animate-pulse" />
                <span className="text-muted-foreground">×</span>
                <span className="inline-block w-3 h-3 rounded-full bg-foreground" />
              </span>
            </div>
          </h1>
          <div className="mt-10">
            <a
              href="#contact"
              className="inline-block border-2 border-foreground text-foreground font-bold text-sm px-8 py-3 rounded-full hover:bg-foreground hover:text-background transition-all duration-200 tracking-widest uppercase"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Marquee 1 */}
      <Marquee items={techStack1} />

      {/* About */}
      <section id="about" className="py-28 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-green font-mono text-lg mb-16">.about</h2>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left column — image + stats */}
          <div className="flex flex-col gap-8">
            <div className="relative w-fit">
              {/* Decorative blobs */}
              <div className="absolute -top-4 -left-4 w-32 h-32 rounded-full bg-green opacity-10 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-green opacity-10 blur-2xl pointer-events-none" />
              <img
                src={profileImg}
                alt="Profile"
                className="w-72 h-80 object-cover rounded-3xl border border-border grayscale hover:grayscale-0 transition-all duration-700 relative z-10"
              />
              {/* Corner accent */}
              <div className="absolute -bottom-2 -right-2 w-72 h-80 border border-green/30 rounded-3xl -z-0" />
              {/* Available badge */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm border border-border rounded-full px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
                <span className="text-xs text-muted-foreground font-medium">Available</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-2xl p-4 text-center hover:border-green/50 transition-colors">
                  <p className="text-2xl font-black text-green leading-none">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — text */}
          <div className="flex flex-col gap-6 pt-2">
            <div>
              <p className="text-xs font-mono text-green mb-2 tracking-widest uppercase">Hello, World!</p>
              <h3 className="text-3xl font-black leading-tight">
                I'm <span className="text-green">Your Name</span>,<br />
                a Full-Stack Developer.
              </h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              A passionate full-stack developer focused on building performant, scalable applications across web, mobile, and backend systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I create responsive, modern web applications with React, Next.js, and TypeScript. I build cross-platform mobile apps with React Native/Expo and Flutter, and craft robust backend systems.
            </p>

            {/* Info list */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-green/10 border border-green/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={14} className="text-green" />
                </div>
                <span className="text-muted-foreground">BS degree in <span className="text-foreground font-medium">Computer Science</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-green/10 border border-green/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} className="text-green" />
                </div>
                <span className="text-muted-foreground">Based in <span className="text-foreground font-medium">Your City, Country</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-green/10 border border-green/20 flex items-center justify-center flex-shrink-0">
                  <Code2 size={14} className="text-green" />
                </div>
                <span className="text-muted-foreground">Focused on <span className="text-foreground font-medium">Web, Mobile & Backend</span></span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-green text-background font-bold text-sm px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-border text-muted-foreground font-medium text-sm px-6 py-2.5 rounded-full hover:border-green hover:text-green transition-all"
              >
                View Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-green font-mono text-lg mb-12">.skills</h2>
        <div className="space-y-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="text-sm px-3 py-1 rounded-full border border-border text-muted-foreground hover:border-green hover:text-green transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Marquee 2 */}
      <Marquee items={techStack2} reverse />

      {/* Projects */}
      <section id="projects" className="py-24 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-green font-mono text-lg mb-12">.Projects</h2>
        <div className="space-y-4">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-6 p-4 rounded-xl border border-border hover:border-green/50 hover:bg-card transition-all duration-300"
            >
              <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-green transition-colors truncate">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <ExternalLink size={16} className="text-muted-foreground group-hover:text-green transition-colors flex-shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-8 md:px-16 text-center">
        <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-black uppercase leading-none tracking-tighter mb-12">
          LET'S<br />
          <span className="text-green">CONNECT</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-border rounded-full px-6 py-3 text-sm font-medium text-muted-foreground hover:border-green hover:text-green transition-all"
          >
            <Facebook size={16} />
            message me
          </a>
          <a
            href="mailto:your@email.com"
            className="flex items-center gap-2 border border-border rounded-full px-6 py-3 text-sm font-medium text-muted-foreground hover:border-green hover:text-green transition-all"
          >
            <Mail size={16} />
            mail me
          </a>
        </div>
        <div className="flex justify-center gap-6 mb-16 text-sm text-muted-foreground">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-green transition-colors flex items-center gap-1">
            <Facebook size={14} /> facebook
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-green transition-colors flex items-center gap-1">
            <Github size={14} /> github
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-8 md:px-16">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026, yourname portfolio</p>
          <p>Developed and designed by <span className="text-green">.yourname</span></p>
          <div className="flex items-center gap-4">
            <a href="mailto:your@email.com" className="hover:text-foreground transition-colors flex items-center gap-1">
              <Mail size={14} /> your@email.com
            </a>
            <a href="tel:+1234567890" className="hover:text-foreground transition-colors flex items-center gap-1">
              <Phone size={14} /> +1 234 567 890
            </a>
          </div>
        </div>
      </footer>

      {/* Available for hire badge */}
      {!badgeDismissed && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-card border border-border rounded-full px-4 py-3 shadow-lg">
          <img src={profileImg} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
          <div className="text-left">
            <p className="text-xs font-semibold text-foreground">yourname is available for hire</p>
            <p className="text-xs text-muted-foreground">Availability: Within the next few weeks</p>
          </div>
          <a
            href="#contact"
            className="bg-green text-background text-xs font-bold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Hire
          </a>
          <button
            onClick={() => setBadgeDismissed(true)}
            className="text-muted-foreground hover:text-foreground transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
