import { useState } from "react";
import { Github, Facebook, Mail, Phone, Sun, Moon, ArrowDown, ExternalLink } from "lucide-react";
import profileImg from "@/assets/profile-placeholder.jpg";
import projectImg from "@/assets/project-placeholder.jpg";

/* ─── DATA ─────────────────────────────────────────────────── */

const allSkills = [
  "C++","Rust","JavaScript","TypeScript","Go","Python","PHP","Swift","Dart",
  "React","Next.js","Angular","Vue.js","Tailwind CSS","React Native","Expo","Flutter",
  "Node.js","Express.js","FastAPI","Laravel","TensorFlow","PyTorch",
  "MongoDB","PostgreSQL","MySQL","Redis","GraphQL","Docker","AWS","Git",
];

const techStack1 = ["React","Next.js","TypeScript","Rust","Go","Python","Node.js","TensorFlow"];
const techStack2 = ["C++","Flutter","PostgreSQL","MongoDB","Docker","AWS","GraphQL","FastAPI"];

const projects = [
  {
    title: "Stealth Scrapper",
    tags: ["MongoDB","NextJS","Python"],
    image: projectImg,
    link: "https://stealthscrapper.vercel.app/",
  },
  {
    title: "AniFlick - Free Anime Movie Streaming Site",
    tags: ["NextJS","Tailwind Css","Supabase"],
    image: projectImg,
    link: "https://aniflick-iota.vercel.app/",
  },
  {
    title: "My Portfolio",
    tags: ["css","Next js","Tailwind"],
    image: projectImg,
    link: "#",
  },
  {
    title: "Extra Judicial Killing Tracker - Philippines | BetterGOV",
    tags: ["NextJS","Python","Tailwind"],
    image: projectImg,
    link: "https://ejk.bettergov.ph/",
  },
  {
    title: "SAMPinas | Custom SAMP CLIENT",
    tags: ["Rust","React","Tailwind"],
    image: projectImg,
    link: "https://github.com/Channdev/SAMPinas",
  },
];

/* ─── MARQUEE ───────────────────────────────────────────────── */
function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border py-4">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {doubled.map((item, i) => (
          <span key={i} className="mx-8 text-sm font-medium text-muted-foreground whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN ──────────────────────────────────────────────────── */
export default function Index() {
  const [light, setLight] = useState(false);
  const [badgeDismissed, setBadgeDismissed] = useState(false);

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-300 ${light ? "light-mode" : ""}`}>

      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-0 border-b border-border transition-colors duration-300"
        style={{ background: "hsl(var(--nav-bg))", borderColor: "hsl(var(--nav-border))", height: "56px" }}
      >
        {/* Logo */}
        <a href="#" className="text-base font-bold text-foreground tracking-tight">
          <span className="text-green">.</span> channdev
        </a>

        {/* Nav links – centered */}
        <nav className="flex items-center gap-8 text-sm font-medium" style={{ color: "hsl(var(--nav-text))" }}>
          <a href="#about"    className="hover:text-foreground transition-colors">About</a>
          <a href="#skills"   className="hover:text-foreground transition-colors">Skills</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#contact"  className="hover:text-foreground transition-colors">Contact</a>
        </nav>

        {/* Right: email + theme toggle */}
        <div className="flex items-center gap-3">
          <a
            href="mailto:your@email.com"
            className="text-sm font-medium hover:text-foreground transition-colors"
            style={{ color: "hsl(var(--nav-text))" }}
          >
            your@email.com
          </a>
          <button
            onClick={() => setLight(!light)}
            className="p-1.5 rounded-full text-muted-foreground hover:text-green transition-colors"
            aria-label="Toggle theme"
          >
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </header>

      {/* ── SOCIAL SIDEBAR ─────────────────────────────────── */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-5">
        <a href="https://facebook.com" target="_blank" rel="noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors">
          <Facebook size={20} />
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors">
          <Github size={20} />
        </a>
      </div>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="min-h-screen flex flex-col justify-center pl-16 pr-8 pt-14">
        <h1 className="font-black leading-[0.92] tracking-tight uppercase" style={{ fontSize: "clamp(4rem,10.5vw,9rem)" }}>
          {/* Line 1 */}
          <div>FULL-STACK</div>

          {/* Line 2: badge + DEVELOPER italic */}
          <div className="flex items-center gap-5 mt-1">
            <span
              className="inline-flex items-center justify-center border-2 border-foreground rounded-xl font-mono font-bold not-italic"
              style={{ fontSize: "clamp(1.2rem,3vw,2.8rem)", padding: "0.2em 0.45em", lineHeight: 1 }}
            >
              &lt;/&gt;
            </span>
            <span className="italic">DEVELOPER</span>
          </div>

          {/* Line 3: & DESIGNER + dots */}
          <div className="flex items-center gap-4 mt-1">
            <span>& DESIGNER</span>
            <span className="flex items-center gap-[3px] not-italic" style={{ fontSize: "clamp(0.8rem,1.6vw,1.4rem)" }}>
              <span className="inline-block rounded-full bg-foreground"   style={{ width: "0.55em", height: "0.55em" }} />
              <span className="text-muted-foreground font-normal text-base">×</span>
              <span className="inline-block rounded-full bg-green animate-pulse" style={{ width: "0.55em", height: "0.55em" }} />
            </span>
          </div>
        </h1>

        <div className="mt-10">
          <a
            href="#contact"
            className="inline-block border-2 border-foreground text-foreground font-bold tracking-widest uppercase hover:bg-foreground hover:text-background transition-all duration-200"
            style={{ fontSize: "0.75rem", padding: "0.75rem 1.75rem", borderRadius: "9999px", letterSpacing: "0.1em" }}
          >
            CONTACT ME
          </a>
        </div>
      </section>

      {/* ── MARQUEE 1 ──────────────────────────────────────── */}
      <Marquee items={techStack1} />

      {/* ── ABOUT ──────────────────────────────────────────── */}
      <section id="about" className="py-24 pl-16 pr-16 max-w-6xl">
        <h2 className="font-mono text-base mb-12 text-green">.about</h2>
        <div className="grid grid-cols-2 gap-20 items-start">
          {/* Left: image */}
          <div>
            <img
              src={profileImg}
              alt="Profile"
              className="w-full max-w-xs aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-500"
              style={{ borderRadius: 0 }}
            />
          </div>

          {/* Right: bio */}
          <div className="pt-2">
            <p className="text-base leading-relaxed text-muted-foreground mb-5">
              Hi, I'm <span className="text-foreground font-medium">Your Name</span>, 19 years old from Philippines. A passionate full-stack developer focused on building performant, scalable applications across web, mobile, and backend systems.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground mb-8">
              I'm a versatile full-stack developer with expertise spanning multiple technology stacks. Creating responsive, modern web applications with React, Next.js, and TypeScript. Building cross-platform mobile apps with React Native/Expo, Flutter, and native iOS development.
            </p>
            <p className="text-base text-muted-foreground">
              <span className="text-foreground">Degree :</span> BS degree in CS
            </p>
          </div>
        </div>
      </section>

      {/* ── SKILLS ─────────────────────────────────────────── */}
      <section id="skills" className="py-24 pl-16 pr-16 max-w-6xl">
        <h2 className="font-mono text-base mb-12 text-green">.skills</h2>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* ── MARQUEE 2 ──────────────────────────────────────── */}
      <Marquee items={techStack2} reverse />

      {/* ── PROJECTS ───────────────────────────────────────── */}
      <section id="projects" className="py-24 pl-16 pr-16 max-w-6xl">
        <h2 className="font-mono text-base mb-12 text-green">.Projects</h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div key={i} className="group flex flex-col gap-4">
              {/* Image */}
              <div className="overflow-hidden w-full aspect-video bg-card">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Meta */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 border border-border text-muted-foreground rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-green transition-colors"
                >
                  View <ExternalLink size={11} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────── */}
      <section id="contact" className="py-32 flex flex-col items-center text-center">
        <h2
          className="font-black leading-none tracking-tight uppercase mb-12"
          style={{ fontSize: "clamp(4rem,13vw,11rem)" }}
        >
          <div>LET'S</div>
          <div className="text-green">CONNECT</div>
        </h2>

        {/* CTA buttons */}
        <div className="flex gap-4 mb-10">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-border rounded-full px-7 py-3 text-sm font-medium text-muted-foreground hover:border-foreground hover:text-foreground transition-all"
          >
            <Facebook size={15} /> message me
          </a>
          <a
            href="mailto:your@email.com"
            className="flex items-center gap-2 border border-border rounded-full px-7 py-3 text-sm font-medium text-muted-foreground hover:border-foreground hover:text-foreground transition-all"
          >
            <Mail size={15} /> mail me
          </a>
        </div>

        {/* Social links */}
        <div className="flex gap-8 text-sm text-muted-foreground">
          <a href="https://facebook.com" target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Facebook size={13} /> facebook
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Github size={13} /> github
          </a>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="border-t border-border py-6 px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© 2026, yourname portfolio</p>
          <p>Developed and designed by <span className="text-foreground">.yourname</span></p>
          <div className="flex items-center gap-5">
            <a href="mailto:your@email.com"
              className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Mail size={12} /> your@email.com
            </a>
            <a href="tel:+1234567890"
              className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Phone size={12} /> (+63)9702458106
            </a>
          </div>
        </div>
      </footer>

      {/* ── SCROLL DOWN BUTTON ─────────────────────────────── */}
      <a
        href="#about"
        className="fixed bottom-6 right-6 z-40 w-10 h-10 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all"
      >
        <ArrowDown size={16} />
      </a>

      {/* ── HIRE BADGE ─────────────────────────────────────── */}
      {!badgeDismissed && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full px-4 py-2.5 border border-border shadow-xl"
          style={{ background: "hsl(var(--nav-bg))" }}
        >
          <img src={profileImg} alt="avatar" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
          <div className="text-left">
            <p className="text-xs font-semibold text-foreground leading-tight">yourname is available for hire</p>
            <p className="text-xs text-muted-foreground leading-tight">Availability: Within the next few weeks</p>
          </div>
          <a
            href="#contact"
            className="bg-green text-background text-xs font-bold px-5 py-2 rounded-full hover:opacity-90 transition-opacity flex-shrink-0"
          >
            Hire
          </a>
          <button
            onClick={() => setBadgeDismissed(true)}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 text-base leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
