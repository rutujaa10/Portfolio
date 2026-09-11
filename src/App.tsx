import { motion } from "motion/react";
import { User, Code, Briefcase, GraduationCap, Trophy, Mail, Github, Linkedin, Twitter, FileText, Calendar, Building2, ChevronRight, ExternalLink, Globe, Send, MessageSquare, MapPin, Phone, Instagram, Heart, AtSign, Facebook } from "lucide-react";
import { useEffect, useState } from "react";
import { HexagonBackground } from "@/src/components/HexagonBackground";
import { IconCloud } from "@/src/components/IconCloud";
import { TypingText } from "@/src/components/TypingText";
import { OrbitingDots } from "@/src/components/OrbitingDots";
import { ScrollVideo } from "@/src/components/ScrollVideo";
import { AccordionGallery } from "@/src/components/AccordionGallery";
import { SplashCursor } from "@/src/components/SplashCursor";
import { ElectricBorder } from "@/src/components/ElectricBorder";

const techLogos = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "/gemini.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
];

const navItems = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Code },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "contact", label: "Contact", icon: Mail },
];

// Tracks a CSS media query so JS-driven visuals (orbit radii) stay in step with
// the Tailwind breakpoints used for layout.
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("about");
  const isSmUp = useMediaQuery("(min-width: 640px)");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const allProjects = [
    {
      title: "VoiceTrace – AI Data Processing",
      description: "End-to-end application with a React.js frontend and Node.js backend to convert unstructured voice inputs into structured, queryable data. Designed REST APIs and data pipelines for extraction, processing, and storage using MongoDB.",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=800&auto=format&fit=crop",
      tech: ["React.js", "Node.js", "MongoDB", "REST API", "JavaScript"],
      live: "#",
      github: "https://github.com/rutujaa10"
    },
    {
      title: "HealthAI",
      description: "Full-stack health application with React, TypeScript, and Tailwind CSS frontend backed by FastAPI + MongoDB. Integrated Gemini API to generate personalized health recommendations with role-based authentication.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
      tech: ["React", "TypeScript", "FastAPI", "MongoDB", "Gemini API"],
      live: "#",
      github: "https://github.com/rutujaa10"
    },
    {
      title: "LevelUp – AI Fitness & Diet Tracker",
      description: "Full-stack fitness and diet tracker with React.js frontend and Node.js/Express + MongoDB backend. Integrated Gemini API to generate personalized workout and diet plans with secure role-based access control.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Gemini API"],
      live: "#",
      github: "https://github.com/rutujaa10"
    }
  ];

  const displayedProjects = showAllProjects ? allProjects : allProjects.slice(0, 3);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    if (id === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const scrollToProjects = () => scrollToSection("projects");

  return (
    <div className="min-h-screen font-sans relative bg-neutral-950 text-white">
      {/* Fluid cursor trail across the whole site. Short stroke: dye and velocity
          dissipate fast and each splat carries half the stock force, so the
          trail reads as a glow near the pointer rather than a long ribbon. */}
      <SplashCursor
        DENSITY_DISSIPATION={5.5}
        VELOCITY_DISSIPATION={3.5}
        PRESSURE={0.1}
        CURL={2.5}
        SPLAT_RADIUS={0.18}
        SPLAT_FORCE={4500}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
        zIndex={40}
      />

      {/* Hexagon Background — fixed so it never causes overflow */}
      <HexagonBackground
        glowColor="rgba(168, 85, 247, 0.8)"
        borderColor="rgba(107, 33, 168, 0.3)"
      />

      {/* Fixed header strip — dark hexagon theme, matches footer */}
      <header
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-center bg-neutral-950/90 backdrop-blur-xl border-b border-purple-900/40"
        style={{ height: "2cm" }}
      >
        <nav>
          <div className="flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full transition-all duration-300 text-xs sm:text-sm font-medium ${activeTab === item.id
                  ? "bg-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)] border border-purple-500/30"
                  : "text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <item.icon size={16} />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Robot animation — fills viewport below the purple header */}
      <ScrollVideo />

      {/* Fixed Resume button — always visible at bottom right */}
      <a
        href="#"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-white/10 bg-neutral-950/40 backdrop-blur-md text-white/20 hover:text-white/70 hover:border-white/25 hover:bg-neutral-950/60 transition-all duration-300 group"
      >
        <FileText size={13} className="shrink-0" />
        <span className="text-[10px] tracking-[0.35em] uppercase font-medium">Resume</span>
      </a>

      {/* Main Content */}
      <main className="relative z-10 pt-16 pb-20 px-4 sm:px-6 max-w-6xl mx-auto pointer-events-none">
        {/* Content Sections */}
        <div className="flex flex-col gap-12 pointer-events-none">
          {/* Tech Stack Card - Solo Section with Split Layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, borderColor: "rgba(168, 85, 247, 0.4)" }}
            className="p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl pointer-events-auto transition-all duration-300"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-7 flex items-center gap-3 text-purple-400">
              <Code size={32} /> Tech Stack & Skills
            </h2>

            <div className="flex flex-col md:flex-row items-stretch gap-8 md:gap-12 lg:gap-20">
              {/* Left: Icon Cloud */}
              <div className="w-full md:w-1/2 relative min-h-[240px] sm:min-h-[320px] lg:min-h-[360px] flex items-center justify-center bg-white/[0.02] rounded-3xl border border-white/5">
                <IconCloud images={techLogos} radius={180} />
              </div>

              {/* Vertical Divider (Desktop only) */}
              <div className="hidden md:block w-[1px] bg-gradient-to-b from-transparent via-purple-500/20 to-transparent"></div>

              {/* Right: Skills List */}
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-zinc-200 mb-4 sm:mb-6 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                  Core Technologies
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "React.js", "Next.js", "Node.js", "Express.js", "MongoDB",
                    "TypeScript", "JavaScript", "FastAPI", "MySQL",
                    "Tailwind CSS", "Python", "Java", "AWS",
                    "REST API", "Git & GitHub", "Postman",
                    "Generative AI", "Agentic AI", "AI Agents",
                    "LLM Integration", "Prompt Engineering", "Gemini API"
                  ].map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{
                        y: -4,
                        scale: 1.06,
                        backgroundColor: "rgba(168, 85, 247, 0.15)",
                        borderColor: "rgba(168, 85, 247, 0.45)",
                        color: "#c084fc",
                        boxShadow: "0 10px 26px -8px rgba(168, 85, 247, 0.55)"
                      }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className="group relative overflow-hidden px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-zinc-300 cursor-default"
                    >
                      {/* Light sweeps across the chip on hover */}
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                      <span className="relative">{skill}</span>
                    </motion.span>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/10 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                  <p className="text-zinc-400 italic text-sm relative z-10 leading-relaxed">
                    "I build robust, scalable web applications by combining modern frontend frameworks with powerful backend architectures."
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Work Experience Section */}
          <div id="experience" className="py-8 sm:py-12 flex flex-col gap-8 sm:gap-12 pointer-events-auto px-2 sm:px-0">
            <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-3 text-purple-400 px-4">
              <Briefcase size={32} /> Work Experience
            </h2>

            <div className="relative space-y-8 sm:space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px lg:before:mx-auto lg:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-purple-500/30 before:to-transparent">

              {/* Experience 1 — Accenture */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative flex items-center justify-between lg:justify-normal lg:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-purple-500/50 bg-neutral-950 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)] shrink-0 lg:order-2 lg:group-odd:-translate-x-1/2 lg:group-even:translate-x-1/2">
                  <Briefcase size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] lg:w-[calc(50%-2.5rem)] lg:order-1 p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">Internship</span>
                    <time className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 lg:hidden">
                      <Calendar size={12} /> Jun 2026 – Jul 2026
                    </time>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">Associate Software Engineer Intern</h3>
                  <div className="flex items-center gap-2 text-zinc-400 text-sm mb-4">
                    <Building2 size={14} />
                    <span>Accenture, Mumbai</span>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Completed training in Generative AI, Agentic AI, and Cybersecurity Essentials.</span>
                    </li>
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Developed understanding of software quality assurance, testing methodologies, and secure application development.</span>
                    </li>
                  </ul>
                </div>
                <time className="hidden lg:block lg:order-3 w-[calc(50%-2.5rem)] text-zinc-500 font-medium group-odd:text-right group-even:text-left px-8">
                  Jun 2026 – Jul 2026
                </time>
              </motion.div>

              {/* Experience 2 — DeepCytes */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative flex items-center justify-between lg:justify-normal lg:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-purple-500/50 bg-neutral-950 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)] shrink-0 lg:order-2 lg:group-odd:-translate-x-1/2 lg:group-even:translate-x-1/2">
                  <Briefcase size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] lg:w-[calc(50%-2.5rem)] lg:order-1 p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">Internship</span>
                    <time className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 lg:hidden">
                      <Calendar size={12} /> Jul 2025 – Dec 2025
                    </time>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">Full Stack Developer Intern</h3>
                  <div className="flex items-center gap-2 text-zinc-400 text-sm mb-4">
                    <Building2 size={14} />
                    <span>DeepCytes Cyber Labs (UK), Mumbai</span>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Developed full-stack features with React.js frontends connected to Node.js/Express REST APIs.</span>
                    </li>
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Improved application performance by <strong className="text-white">35%</strong> through frontend optimization and reduced network overhead.</span>
                    </li>
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Integrated AI-based processing systems to enhance real-time analysis capabilities.</span>
                    </li>
                  </ul>
                </div>
                <time className="hidden lg:block lg:order-3 w-[calc(50%-2.5rem)] text-zinc-500 font-medium group-odd:text-right group-even:text-left px-8">
                  Jul 2025 – Dec 2025
                </time>
              </motion.div>

              {/* Experience 3 — Lotus Educare */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative flex items-center justify-between lg:justify-normal lg:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-purple-500/50 bg-neutral-950 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)] shrink-0 lg:order-2 lg:group-odd:-translate-x-1/2 lg:group-even:translate-x-1/2">
                  <Briefcase size={18} />
                </div>
                <div className="w-[calc(100%-4rem)] lg:w-[calc(50%-2.5rem)] lg:order-1 p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-xl transition-all duration-300 hover:border-purple-500/40 hover:bg-white/[0.07]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">Internship</span>
                    <time className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 lg:hidden">
                      <Calendar size={12} /> Jun 2023 – Jul 2023
                    </time>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">Full Stack Developer Intern</h3>
                  <div className="flex items-center gap-2 text-zinc-400 text-sm mb-4">
                    <Building2 size={14} />
                    <span>Lotus Educare, Mumbai</span>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Developed backend services using Node.js and MySQL, improving response time by <strong className="text-white">40%</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Designed efficient CRUD operations and optimized database queries for scalability.</span>
                    </li>
                    <li className="flex items-start gap-2 text-zinc-400 text-sm">
                      <ChevronRight size={14} className="mt-1 text-purple-500 shrink-0" />
                      <span>Implemented validation and structured data handling, improving system reliability.</span>
                    </li>
                  </ul>
                </div>
                <time className="hidden lg:block lg:order-3 w-[calc(50%-2.5rem)] text-zinc-500 font-medium group-odd:text-right group-even:text-left px-8">
                  Jun 2023 – Jul 2023
                </time>
              </motion.div>

            </div>
          </div>

          {/* Projects Preview */}
          <motion.div
            id="projects"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-5 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl pointer-events-auto transition-all duration-300"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-3 text-purple-400">
              <Briefcase size={32} /> Featured Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
              {displayedProjects.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group flex flex-col bg-zinc-900/50 rounded-3xl border border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-60"></div>
                  </div>

                  <div className="p-4 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-zinc-400 text-sm mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-zinc-400">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex gap-3">
                      <a
                        href={project.live}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-purple-400 transition-colors"
                      >
                        <Globe size={14} /> LIVE DEMO
                      </a>
                      <a
                        href={project.github}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs hover:bg-white/10 transition-colors"
                      >
                        <Code size={14} /> SOURCE
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* More Projects Button */}
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(147, 51, 234, 0.9)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-purple-600 text-white font-bold tracking-wider uppercase text-sm transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
              >
                {showAllProjects ? "Show Less" : "More Projects"}
                <ExternalLink size={18} className={showAllProjects ? "rotate-180 transition-transform" : ""} />
              </motion.button>
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-12 sm:py-20 flex flex-col pointer-events-auto"
          >
            <div className="flex justify-start mb-10 sm:mb-16">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">Education</h2>
            </div>

            <div className="relative space-y-10 sm:space-y-16 pl-4">
              {/* Vertical Line */}
              <div className="absolute left-[35px] top-2 bottom-2 w-[2px] bg-purple-500/30"></div>

              {/* Education Item 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex gap-4 sm:gap-8 items-start group"
              >
                <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">B.Tech in Information Technology</h3>
                  <p className="text-zinc-400 text-base sm:text-lg mb-1">Shah and Anchor Engineering College, Mumbai</p>
                  <p className="text-zinc-500 font-medium mb-3">2024 – 2027</p>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold">
                    <Trophy size={14} />
                    CGPA: 9.68 / 10
                  </div>
                </div>
              </motion.div>

              {/* Education Item 2 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative flex gap-4 sm:gap-8 items-start group"
              >
                <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">Diploma in Information Technology</h3>
                  <p className="text-zinc-400 text-base sm:text-lg mb-1">Bharati Vidyapeeth Institute of Technology, Kharghar</p>
                  <p className="text-zinc-500 font-medium mb-3">2021 – 2024</p>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold">
                    <Trophy size={14} />
                    Percentage: 89.81%
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Achievements Section */}
          <motion.div
            id="achievements"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-12 sm:py-20 flex flex-col items-center pointer-events-auto"
          >
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">Achievements</h2>
              <p className="text-zinc-500 text-base sm:text-lg">Beyond the code — leadership, competition, and recognition.</p>
            </div>

            <AccordionGallery
              items={[
                {
                  image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=900&auto=format&fit=crop",
                  label: "National-Level Basketball Champion",
                  description:
                    "Winner of National-Level Basketball Championship and represented University of Mumbai at the National level."
                },
                {
                  image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=900&auto=format&fit=crop",
                  label: "Mumbai City Basketball Captain",
                  description:
                    "Captain of the Mumbai City Basketball Team — demonstrating leadership, teamwork, discipline, and performance under pressure."
                },
                {
                  image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop",
                  label: "Hackathons & Tech Competitions",
                  description:
                    "Participated in multiple hackathons and technical competitions, applying full-stack skills to build real-world solutions under time constraints."
                }
              ]}
              defaultIndex={1}
              accentColor="#a855f7"
              overlayColor="#0a0a0a"
              textColor="#ffffff"
              height={440}
              gap={10}
              radius={24}
              expandRatio={0.52}
              orientation="horizontal"
              duration={0.6}
              ease="power3.out"
              parallax={0.5}
              tilt={8}
              stagger={0.06}
              trigger="hover"
              grayscale
              showLabels
            />
          </motion.div>

          {/* Contact Section - Redesigned to match image */}
          <motion.div
            id="contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="contact-stage py-12 sm:py-14 lg:py-6 relative pointer-events-auto"
          >
            {/* Atmospheric Background */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-purple-900/10 rounded-full blur-[150px]"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto items-start">
              {/* Left: Send a Message Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-2xl"
              >
                <div className="mb-6">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1.5">Send a Message</h2>
                  <p className="text-sm text-zinc-500">I'll get back to you within 24 hours.</p>
                </div>

                <form className="space-y-5">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
                      <User size={14} className="text-purple-500" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
                      <Mail size={14} className="text-purple-500" />
                      Your Email
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
                      <MessageSquare size={14} className="text-purple-500" />
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your project..."
                      className="w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-700 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all resize-none"
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl bg-transparent border border-purple-500/30 text-white font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-purple-500/10 hover:border-purple-500 transition-all group"
                  >
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </form>
              </motion.div>

              {/* Right: Photo + Direct Contact & Socials */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2 space-y-6 sm:space-y-7"
              >
                {/* Photo and intro share a row, so the section reads in one screen */}
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <div className="relative shrink-0">
                    <OrbitingDots radius={isSmUp ? 100 : 88} count={4} color="#a855f7" duration={15} />
                    <OrbitingDots radius={isSmUp ? 112 : 100} count={3} color="#ec4899" duration={20} />
                    {/* borderRadius 9999 clamps to half the box, so the traced
                        path collapses to a pure circle, not a rounded square. */}
                    <ElectricBorder color="#a855f7" speed={1} chaos={0.1} borderRadius={9999}>
                      <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-tr from-purple-600 via-transparent to-purple-400 shadow-[0_0_50px_rgba(168,85,247,0.25)]">
                        <div className="w-full h-full rounded-full overflow-hidden border-4 border-neutral-950 bg-neutral-900">
                          <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
                            alt="Rutuja Nalwade"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="absolute -top-3 -right-3 w-6 h-6 bg-purple-500 rounded-full blur-lg animate-pulse"></div>
                        <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-purple-600/30 rounded-full blur-2xl"></div>
                      </div>
                    </ElectricBorder>
                  </div>

                  <div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
                      Let's <span className="text-purple-500">Connect</span>
                    </h2>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
                    </p>
                  </div>
                </div>

                {/* Direct Contact */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Send size={20} className="text-purple-500 rotate-[-45deg]" />
                    <h3 className="text-xl font-bold text-white">Direct Contact</h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { icon: AtSign, label: "Email", value: "rutujanalawadee10@gmail.com", href: "mailto:rutujanalawadee10@gmail.com" },
                      { icon: Phone, label: "Phone", value: "+91-9137670761", href: "tel:+919137670761" },
                      { icon: MapPin, label: "Location", value: "Mumbai, Maharashtra", href: "#" }
                    ].map((item, idx) => (
                      <motion.a
                        key={idx}
                        href={item.href}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.05] transition-all group"
                      >
                        <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                          <item.icon size={22} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">{item.label}</p>
                          <p className="text-sm sm:text-base font-medium text-white group-hover:text-purple-400 transition-colors break-all sm:break-normal">{item.value}</p>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>

                {/* Social Presence */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Social Presence</h3>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { icon: Github, href: "https://github.com/rutujaa10" },
                      { icon: Linkedin, href: "https://www.linkedin.com/in/rutujanalawade10/" },
                    ].map((social, idx) => (
                      <motion.a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -5, scale: 1.1 }}
                        className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-purple-500/20 hover:border-purple-500/40 hover:text-purple-400 transition-all"
                      >
                        <social.icon size={24} />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>


      {/* Footer */}
      <footer className="relative z-10 bg-neutral-950/50 backdrop-blur-md border-t border-white/5 pt-14 sm:pt-20 pb-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-12 mb-12 md:mb-16">
            {/* Brand Section */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                  R
                </div>
                <span className="text-xl font-bold text-white tracking-tight">Rutuja Nalwade</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                Full Stack Developer dedicated to crafting high-performance digital experiences with cutting-edge technology.
              </p>
            </div>

            {/* Navigation Section */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5 sm:mb-8">Navigation</h4>
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-zinc-500 hover:text-purple-400 transition-colors text-sm font-medium"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Section */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-5 sm:mb-8">Connect</h4>
              <div className="flex flex-col gap-4 mb-8">
                <a href="mailto:rutujanalawadee10@gmail.com" className="text-zinc-500 hover:text-purple-400 transition-colors text-sm font-medium">
                  rutujanalawadee10@gmail.com
                </a>
                <span className="text-zinc-500 text-sm font-medium">+91-9137670761</span>
              </div>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: "https://github.com/rutujaa10" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/rutujanalawade10/" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-purple-500/20 hover:border-purple-500/40 hover:text-purple-400 transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-600 text-xs">
              © 2025 Rutuja Nalwade. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-zinc-600 text-xs">
              <span>Made with</span>
              <Heart size={12} className="text-purple-500 fill-purple-500" />
              <span>by Rutuja</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
