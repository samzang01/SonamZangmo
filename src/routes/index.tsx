import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, useSpring, useMotionValue, animate } from "motion/react";
import {
  Brain, Code2, Database, Github, Linkedin, Mail, Phone,
  ArrowRight, Award, Sparkles, Cpu, Eye, MessageSquare,
  CheckCircle2, ExternalLink, MapPin
} from "lucide-react";
import heroPortrait from "@/assets/profile.jpg";
import projSmartSort from "@/assets/proj-smartsort.png";
import projCurriculum from "@/assets/proj-curriculum.png";
import projNoDue from "@/assets/proj-nodue.png";
import projHandSign from "@/assets/proj-handsign.png";
import zhidhay1 from "@/assets/zhidhay-1.png";
import zhidhay2 from "@/assets/zhidhay-2.png";
import womensHack1 from "@/assets/womens-hack-1.png";
import womensHack2 from "@/assets/womens-hack-2.png";
import womensHack3 from "@/assets/womens-hack-3.png";
import devforgeFinalist from "@/assets/devforge-finalist.jpeg";
import logo from "@/assets/logo.png"; // Adjust path based on your alias
export const Route = createFileRoute("/")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Sonam Zangmo — AI Developer & Full-Stack Engineer" },
      { name: "description", content: "Portfolio of Sonam Zangmo, AI Developer specializing in computer vision, machine learning, and intelligent systems." },
    ],
  }),
});

const skills = {
  "AI / ML": ["Python", "Computer Vision", "YOLO", "NLP", "Sentence-BERT", "Data Analysis"],
  "Frontend": ["React", "JavaScript", "HTML / CSS", "Tailwind", "Figma"],
  "Backend": ["Node.js", "MongoDB", "MySQL", "REST APIs", "Git / GitHub"],
};

const projects = [
  {
    title: "SmartSort",
    tag: "AI / Computer Vision",
    period: "Feb — Jun 2025",
    description: "AI-powered waste classification using YOLO. Real-time detection across 7 recycling categories with ~90% accuracy.",
    stack: ["YOLO", "Python", "React", "OpenCV"],
    link: "https://smartsort-1.onrender.com/",
    image: projSmartSort as string | null,
  },
  {
    title: "Curriculum Gap Analyzer",
    tag: "NLP",
    period: "Aug — Nov 2025",
    description: "Upload curriculum notes and student notes — the analyzer detects missing concepts and gives targeted feedback to improve learning outcomes. Built with Sentence-BERT + TF-IDF + RAKE at 96% accuracy.",
    stack: ["Sentence-BERT", "TF-IDF", "Python", "React"],
    link: "https://profound-trifle-3abe66.netlify.app/",
    image: projCurriculum,
  },
  {
    title: "No-Due System",
    tag: "Full-Stack · UX",
    period: "2025",
    description: "Tracking student dues across departments was inefficient with manual paperwork, causing delays and confusion. Research with students and admin staff revealed a need for a real-time, mobile-friendly platform that shows due statuses and deadlines clearly. The system streamlines clearance and brings transparency for both students and staff.",
    stack: ["React", "Node.js", "MySQL", "UX Research"],
    link: null,
    image: projNoDue,
  },
  {
    title: "Hand Sign Language Recognition",
    tag: "AI / Computer Vision",
    period: "2026",
    description: "A real-time web app that interprets the Seljay Sumchu (Bhutanese alphabet) sign language using Computer Vision and Deep Learning. A YOLO-based model identifies hand orientations for all 30 Dzongkha letters, translating gestures into digital text/audio. Built to bridge communication gaps for the deaf and hard-of-hearing community — aligned with UX for Social Good.",
    stack: ["YOLO", "Python", "React", "Deep Learning"],
    link: "https://bhsl-recognition-8shg.onrender.com/",
    image: projHandSign,
  },
];

const achievements: { year: string; title: string; body: string; images?: string[] }[] = [
  {
    year: "2025",
    title: "National Startup Weekend — Top 3 (Zhidhay)",
    body: "Co-built Zhidhay, a rental property management platform for medium-scale owners — streamlining rent collection, maintenance and move-ins. Recognized in the Top 3 nationally and awarded BTN 500,000.",
    images: [zhidhay1, zhidhay2],
  },
  {
    year: "2026",
    title: "Women's Hackathon — \"By Women, For Women\"",
    body: "Participated in the three-day \"By Women, For Women\" hackathon, where our team tackled the critical challenge of after-school childcare for working mothers. We developed SkillHub Bhutan, a platform that matches children with local women mentors for safe, skill-based care. This initiative dual-purposely supports professional mothers while generating income opportunities for unemployed women and youth in our community. An incredible experience collaborating with driven individuals to build solutions that promote both child development and economic empowerment.",
    images: [womensHack1, womensHack2, womensHack3],
  },
  {
    year: "2024",
    title: "Finalist — DevForge Dragon's Lair",
    body: "Pitched Telemenjong, a telemedicine concept for remote consultations.",
    images: [devforgeFinalist],
  },
];

const certifications = [
  { title: "Google Data Analytics Professional Certificate", issuer: "Coursera", year: "2026" },
  { title: "Google UX Design Professional Certificate", issuer: "Coursera", year: "2026" },
  { title: "AWS Academy Cloud Foundations", issuer: "AWS Academy", year: "2024" },
];

const marqueeBrands = ["Python", "React", "Node.js", "MongoDB", "YOLO", "TensorFlow", "Figma", "MySQL", "Next.js", "AWS"];

// ---------- Reveal helpers ----------
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const }
  }),
};

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function PortfolioPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
      <Cursor />
    </div>
  );
}

function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => scrollY.on("change", (v) => setScrolled(v > 30)), [scrollY]);

  return (
    <motion.header
      initial={{ y: -80 }} animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border/50 py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* --- Updated Logo Section --- */}
<a href="#top" className="flex items-center gap-3 font-display text-lg font-bold group">
  <motion.span
    whileHover={{ rotate: 360, scale: 1.1 }}
    transition={{ duration: 0.6, ease: "easeInOut" }}
    className="size-10 rounded-xl overflow-hidden bg-white/5 grid place-items-center border border-white/10 glow-magenta transition-all group-hover:border-magenta-glow/50"
  >
    <img 
      src={"../src/assets/logo.png"} 
      alt="Sonam Logo" 
      className="size-7 object-contain brightness-110" 
    />
  </motion.span>
  
  {/* <span className="tracking-tighter">
    Sonam<span className="text-magenta-glow">.</span>
  </span> */}
</a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="relative hover:text-foreground transition-colors group">
              {item}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
        </nav>
        <motion.a
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground glow-crimson"
        >
          Hire me <ArrowRight className="size-4" />
        </motion.a>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Tilt
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 10 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 10 });

  return (
    <section id="top" ref={ref} className="relative pt-32 pb-20 overflow-hidden">
      {/* animated bg blobs */}
      <motion.div
        className="absolute top-1/4 -right-32 size-[500px] rounded-full"
        style={{ background: "var(--gradient-crimson)", filter: "blur(40px)" }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 -left-32 size-[400px] rounded-full opacity-60"
        style={{ background: "var(--gradient-crimson)", filter: "blur(60px)" }}
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center relative">
        <div>
          <motion.p variants={fadeUp} initial="hidden" animate="show" className="eyebrow mb-5">AI Developer · Bhutan</motion.p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95]">
            {["Sonam", "Zangmo"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={`block ${i === 1 ? "text-gradient-crimson" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            AI Developer & Full-Stack Engineer specializing in
            <span className="text-foreground"> computer vision</span>,
            <span className="text-foreground"> machine learning</span>, and
            <span className="text-foreground"> intelligent systems</span>.
            Building meaningful solutions with code and curiosity.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground glow-crimson"
            >
              View my work <ArrowRight className="size-4" />
            </motion.a>
            <motion.a
    whileHover={{ scale: 1.05, y: -2 }}
    whileTap={{ scale: 0.97 }}
    href="https://drive.google.com/file/d/1Q_9LYPR2fvDDSQ2VQyIYWkZ8RgrqOrO6/view?usp=sharing" // Replace with your actual video link
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-magenta-glow px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,0,79,0.3)] hover:shadow-[0_0_30px_rgba(255,0,79,0.5)] transition-all"
  >
    <svg 
      className="size-4" 
      fill="currentColor" 
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
    Video Resume
  </motion.a>
  {/* Download CV Button */}
  <motion.a
    whileHover={{ scale: 1.05, y: -2 }}
    whileTap={{ scale: 0.97 }}
    href="../src/assets/cv.pdf" // Ensure this PDF is in your 'public' folder
    download="Sonam_Zangmo_CV.pdf"
    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10 hover:border-white/20 transition-all"
  >
    <svg 
      className="size-4" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      viewBox="0 0 24 24"
    >
      <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
    Download CV
  </motion.a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 flex items-center gap-5 text-muted-foreground"
          >
            {[
              { icon: Linkedin, href: "https://www.linkedin.com/in/sonamzangmoo" },
              { icon: Mail, href: "mailto:szangmo806@gmail.com" },
              { icon: Github, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i} href={href} target="_blank" rel="noreferrer"
                whileHover={{ y: -3, color: "var(--color-primary)" }}
                className="hover:text-primary transition-colors"
              >
                <Icon className="size-5" />
              </motion.a>
            ))}
            <span className="h-px w-12 bg-border" />
            <span className="text-xs flex items-center gap-1.5"><MapPin className="size-3.5" /> Thimphu, Bhutan</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          style={{ perspective: 1000 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-6 rounded-3xl"
            style={{ background: "var(--gradient-crimson)" }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden card-elevated border border-border"
          >
            <img
              src={heroPortrait}
              alt="Sonam Zangmo, AI Developer"
              width={896} height={1152}
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs eyebrow">Currently</p>
                <p className="font-display text-xl font-bold">BSc CS · GCIT '26</p>
              </div>
              <motion.span
                className="size-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            whileHover={{ y: -5, scale: 1.03 }}
            className="hidden md:block absolute -left-10 top-12 card-elevated rounded-2xl p-5 border border-border w-48 z-10"
          >
            <p className="font-display text-4xl font-bold">
              <Counter to={10} suffix="+" />
            </p>
            <p className="text-xs text-muted-foreground mt-1">Projects shipped across AI, web & data</p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-primary">
              <Sparkles className="size-3" /> Actively building
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground text-xs flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>SCROLL</span>
        <span className="h-8 w-px bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}

function Marquee() {
  return (
    <section className="py-10 border-y border-border/50 overflow-hidden bg-surface/30">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {[...marqueeBrands, ...marqueeBrands, ...marqueeBrands].map((b, i) => (
          <span key={i} className="font-display text-2xl font-bold text-muted-foreground/60 flex items-center gap-12">
            {b} <span className="text-primary">★</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-10">
        <Reveal>
          <p className="eyebrow mb-3">About me</p>
          <h2 className="text-4xl font-bold uppercase">
            Curiosity meets <span className="text-gradient-crimson">computation</span>
          </h2>
        </Reveal>
        <div className="lg:col-span-2 space-y-5 text-muted-foreground leading-relaxed text-lg">
          <Reveal delay={1}>
            <p>I'm a final-year <span className="text-foreground">BSc Computer Science</span> student at Gyalpozhing College of Information Technology, focused on artificial intelligence, computer vision, and intelligent system design.</p>
          </Reveal>
          <Reveal delay={2}>
            <p>My work sits at the intersection of <span className="text-foreground">research and product</span> — training deep learning models, designing thoughtful UX, and shipping full-stack apps end-to-end. Recent highlights include a YOLO model for real-time waste classification and an NLP-driven curriculum gap analyzer at 96% accuracy.</p>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Cpu, label: "AI / ML" },
              { icon: Eye, label: "Computer Vision" },
              { icon: MessageSquare, label: "NLP" },
            ].map(({ icon: Icon, label }, i) => (
              <Reveal key={label} delay={i + 3}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "var(--color-primary)" }}
                  className="card-elevated rounded-xl p-4 border border-border flex items-center gap-3 cursor-default"
                >
                  <div className="size-10 rounded-lg bg-primary/15 grid place-items-center text-primary">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-semibold text-foreground">{label}</span>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow mb-3">Tech stack</p>
            <h2 className="text-4xl font-bold uppercase">Tools I build with</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], i) => (
            <Reveal key={category} delay={i}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="card-elevated rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors h-full"
              >
                <div className="flex items-center gap-3 mb-5">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="size-10 rounded-lg bg-primary grid place-items-center text-primary-foreground glow-crimson"
                  >
                    {i === 0 ? <Brain className="size-5" /> : i === 1 ? <Code2 className="size-5" /> : <Database className="size-5" />}
                  </motion.div>
                  <h3 className="font-display text-xl font-bold">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s, j) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * j }}
                      whileHover={{ scale: 1.08, backgroundColor: "var(--color-primary)", color: "var(--color-primary-foreground)" }}
                      className="text-xs px-3 py-1.5 rounded-full bg-surface border border-border text-muted-foreground cursor-default"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <p className="eyebrow mb-3">Selected work</p>
              <h2 className="text-4xl font-bold uppercase">Recent <span className="text-gradient-crimson">projects</span></h2>
            </div>
            <p className="text-muted-foreground max-w-md">From AI research prototypes to full-stack platforms — a snapshot of what I've been building.</p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const CardInner = (
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group card-elevated rounded-2xl border border-border hover:border-primary/50 transition-colors hover:shadow-[var(--shadow-glow)] h-full relative overflow-hidden flex flex-col"
              >
                {p.image && (
                  <div className="aspect-video overflow-hidden bg-surface border-b border-border">
                    <img src={p.image} alt={p.title} className="size-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4 relative">
                    <span className="text-xs eyebrow">{p.tag}</span>
                    {p.link && (
                      <motion.div whileHover={{ rotate: 45 }}>
                        <ExternalLink className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </motion.div>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-2 relative">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 relative">{p.period}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 relative flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border relative">
                    {p.stack.map((t) => (
                      <span key={t} className="text-[11px] px-2 py-1 rounded bg-primary/10 text-primary font-medium">{t}</span>
                    ))}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline relative">
                      Visit live site <ArrowRight className="size-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
            return (
              <Reveal key={p.title} delay={i}>{CardInner}</Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <Reveal>
            <p className="eyebrow mb-3">Achievements</p>
            <h2 className="text-4xl font-bold uppercase mb-8">
              Recognized for <span className="text-gradient-crimson">impact</span>
            </h2>
          </Reveal>
          <div className="space-y-4">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i}>
                <motion.div
                  whileHover={{ x: 6 }}
                  className="card-elevated rounded-xl p-5 border border-border border-l-2 border-l-primary"
                >
                  <div className="flex items-start gap-4">
                    <Award className="size-6 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h4 className="font-bold">{a.title}</h4>
                        <span className="text-xs text-muted-foreground">{a.year}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{a.body}</p>
                      {a.images && a.images.length > 0 && (
                        <div className={`mt-4 grid gap-2 ${a.images.length === 1 ? "grid-cols-1" : a.images.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                          {a.images.map((src, idx) => (
                            <motion.div
                              key={idx}
                              whileHover={{ scale: 1.03 }}
                              className="aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface"
                            >
                              <img src={src} alt={`${a.title} ${idx + 1}`} className="size-full object-cover" />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow mb-3">Education</p>
            <h2 className="text-4xl font-bold uppercase mb-8">Academic <span className="text-gradient-crimson">journey</span></h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="card-elevated rounded-2xl p-6 border border-border">
              <p className="text-xs eyebrow mb-2">Aug 2022 — Jun 2026</p>
              <h3 className="font-display text-2xl font-bold">BSc in Computer Science</h3>
              <p className="text-muted-foreground text-sm mb-5">Gyalpozhing College of Information Technology</p>
              <div className="space-y-2">
                {[
                  "Artificial Intelligence & Machine Learning",
                  "Advanced Deep Learning",
                  "Natural Language Processing",
                  "Data Analytics & Visualization",
                  "Modern Database Design",
                  "Front End Web Development",
                ].map((c, i) => (
                  <motion.div
                    key={c}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="size-4 text-primary shrink-0" /> {c}
                  </motion.div>
                ))}
              </div>
            </div>
<br />
            <div className="card-elevated rounded-2xl p-6 border border-border">
              <p className="text-xs eyebrow mb-2">2021</p>
              <h3 className="font-display text-2xl font-bold">Pure Science</h3>
              <p className="text-muted-foreground text-sm mb-5">Ugyen Academy Higher Secondary School</p>
              <div className="space-y-2">
                {[
          
                ].map((c, i) => (
                  <motion.div
                    key={c}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="size-4 text-primary shrink-0" /> {c}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow mb-3">Certifications</p>
            <h2 className="text-4xl font-bold uppercase">Verified <span className="text-gradient-crimson">credentials</span></h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i}>
              <motion.div
                whileHover={{ y: -6, rotateZ: -1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="card-elevated rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors h-full"
              >
                <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }}>
                  <Award className="size-8 text-primary mb-4" />
                </motion.div>
                <h3 className="font-bold leading-snug mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.issuer} · {c.year}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="card-elevated rounded-3xl p-8 sm:p-12 border border-border relative overflow-hidden">
            <motion.div
              className="absolute -top-20 -right-20 size-64 rounded-full"
              style={{ background: "var(--gradient-crimson)" }}
              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative grid md:grid-cols-2 gap-10 items-start">
              <div>
                <p className="eyebrow mb-3">Let's connect</p>
                <h2 className="text-4xl font-bold uppercase mb-4">Have a project <br /><span className="text-gradient-crimson">in mind?</span></h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Open to internships, collaborations and AI engineering roles. Drop a message and I'll get back within 24 hours.
                </p>
                <div className="space-y-3 text-sm">
                  {[
                    { Icon: Mail, label: "szangmo806@gmail.com", href: "mailto:szangmo806@gmail.com" },
                    { Icon: Phone, label: "+975 17511575", href: "tel:+97517511575" },
                    { Icon: Linkedin, label: "linkedin.com/in/sonamzangmoo", href: "https://www.linkedin.com/in/sonamzangmoo" },
                  ].map(({ Icon, label, href }) => (
                    <motion.a
                      key={label} href={href} target="_blank" rel="noreferrer"
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Icon className="size-4 text-primary" /> {label}
                    </motion.a>
                  ))}
                </div>
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-4"
              >
                {[
                  <input key="n" required placeholder="Your name" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />,
                  <input key="e" required type="email" placeholder="Email address" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />,
                  <textarea key="m" required rows={4} placeholder="Tell me about your project…" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" />,
                ].map((el, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    {el}
                  </motion.div>
                ))}
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground glow-crimson"
                >
                  {sent ? <>Message sent <CheckCircle2 className="size-4" /></> : <>Send message <ArrowRight className="size-4" /></>}
                </motion.button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between flex-wrap gap-4 text-sm text-muted-foreground">
        <p>© 2026 Sonam Zangmo. Built with care in Bhutan.</p>
        <div className="flex items-center gap-5">
          {[
            { Icon: Linkedin, href: "https://www.linkedin.com/in/sonamzangmoo" },
            { Icon: Mail, href: "mailto:szangmo806@gmail.com" },
            { Icon: Github, href: "#" },
          ].map(({ Icon, href }, i) => (
            <motion.a
              key={i} href={href} target="_blank" rel="noreferrer"
              whileHover={{ y: -3 }}
              className="hover:text-primary transition-colors"
            >
              <Icon className="size-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 28 });
  const sy = useSpring(y, { stiffness: 400, damping: 28 });

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX - 16); y.set(e.clientY - 16); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="fixed top-0 left-0 size-8 rounded-full pointer-events-none z-[100] hidden md:block mix-blend-difference"
    >
      <div className="size-full rounded-full border border-primary opacity-60" />
    </motion.div>
  );
}
