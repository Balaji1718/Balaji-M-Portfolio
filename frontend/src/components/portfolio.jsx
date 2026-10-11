import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
  ZoomIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import certifications, { achievements } from "@/data/certifications";
import experience from "@/data/experience";
import personal from "@/data/personal";
import projects from "@/data/projects";
import skills from "@/data/skills";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "work"],
  ["Experience", "experience"],
  ["Certifications", "certifications"],
  ["Achievements", "achievements"],
  ["Contact", "contact"],
];

function SectionHeading({ section, eyebrow, title }) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-accent">
        <span className="font-semibold">{section}</span>
        {eyebrow ? (
          <>
            <span className="mx-2 font-normal text-muted-foreground/40">·</span>
            <span className="text-muted-foreground">{eyebrow}</span>
          </>
        ) : null}
      </p>
      <h2 className="mt-1.5 max-w-[42ch] text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-ink break-words">
        {title}
      </h2>
    </div>
  );
}

function SocialLink({ href, label, icon: Icon, compact = false }) {
  if (!href) return null;
  const common = `inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-xs sm:text-sm transition-colors max-w-full ${
    compact
      ? "text-muted-foreground hover:bg-muted hover:text-ink"
      : "border border-border bg-surface/70 text-ink hover:border-accent/40 hover:text-accent"
  }`;
  return (
    <a className={common} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      <Icon aria-hidden="true" size={15} className="shrink-0" />
      <span className="truncate">{label}</span>
    </a>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = navigation.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (id) => {
    closeMenu();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-2 sm:px-6 sm:pt-3">
      <nav
        aria-label="Main navigation"
        className={`journal-surface mx-auto max-w-6xl border transition-all duration-200 ${
          menuOpen
            ? "rounded-2xl shadow-xl bg-surface/98 backdrop-blur-xl border-border"
            : `rounded-full ${scrolled ? "border-border shadow-soft bg-surface/95" : "border-border/70 bg-surface/90"}`
        } px-3 py-2`}
      >
        <div className="flex min-h-10 items-center justify-between gap-2 sm:gap-3">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex min-w-0 items-center gap-2 pl-1"
            aria-label={`${personal.name} home`}
          >
            <span
              className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-mono text-xs font-semibold text-accent-foreground"
              aria-hidden="true"
            >
              {personal.initials}
            </span>
            <span className="max-w-28 sm:max-w-none truncate text-sm font-semibold text-ink">
              {personal.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-0.5 xl:flex">
            {navigation.slice(1).map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs transition-colors ${
                  active === id
                    ? "bg-muted text-ink font-medium"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-ink"
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={personal.resume}
              download="Balaji_M_Resume.pdf"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-accent px-3.5 sm:px-4 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Resume</span>
            </a>
            <Button
              variant="ghost"
              size="icon"
              className="size-9 rounded-full xl:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border/70 mt-2 pt-2 pb-1 xl:hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {navigation.map(([label, id]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(id);
                    }}
                    aria-current={active === id ? "location" : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                      active === id
                        ? "bg-accent/10 font-semibold text-accent"
                        : "text-ink/80 hover:bg-muted hover:text-ink active:bg-muted"
                    }`}
                  >
                    <span>{label}</span>
                    {active === id && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl scroll-mt-20 gap-4 px-4 pb-8 pt-4 sm:px-8 sm:pt-10 sm:pb-12 lg:grid-cols-12 min-w-0">
      <div className="journal-surface rise-in rounded-2xl border border-border p-5 sm:p-9 lg:col-span-7 min-w-0">
        <h1 className="max-w-[19ch] text-balance text-3xl font-semibold leading-[1.15] text-ink sm:text-5xl lg:text-[3.25rem] break-words">
          Hi, I’m {personal.name}.
          <span className="mt-2.5 block text-lg font-normal leading-snug text-ink/75 sm:text-2xl">
            {personal.supportingDescription}
          </span>
        </h1>
        <p className="mt-4 sm:mt-5 max-w-[55ch] text-pretty text-sm leading-relaxed sm:leading-7 text-muted-foreground sm:text-base">{personal.introduction}</p>
        <div className="mt-6 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3">
          <a href="#work" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 sm:px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90">
            View My Works <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          <a href={personal.resume} download="Balaji_M_Resume.pdf" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 sm:px-5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent">
            <FileText size={16} aria-hidden="true" /> Download Resume
          </a>
        </div>
        <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
          <SocialLink href={personal.github} label="GitHub" icon={Github} />
          <SocialLink href={personal.linkedin} label="LinkedIn" icon={Linkedin} />
          <SocialLink href={`mailto:${personal.email}`} label="Email" icon={Mail} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 min-w-0">
        <div className="journal-surface rounded-2xl border border-border p-5 sm:p-6 sm:col-span-2 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Engineering notebook</p>
            <BookOpen size={17} className="text-accent" aria-hidden="true" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-xl sm:text-2xl font-semibold text-ink">A record of the work.</p>
          <p className="mt-2 max-w-[45ch] text-sm leading-6 text-muted-foreground">5 practical builds across web, mobile, AI integrations, and data-driven dashboards with considered technical details.</p>
          <a href="#work" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">Explore projects ({projects.length}) <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="journal-surface rounded-2xl border border-border p-4.5 sm:p-5 min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Academic Institution</p>
          <p className="mt-2 text-sm font-medium leading-snug text-ink">{personal.college}</p>
          <p className="mt-1 font-mono text-xs font-semibold text-accent">CGPA: {personal.cgpa}</p>
        </div>
        <div className="journal-surface rounded-2xl border border-border p-4.5 sm:p-5 min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Based in</p>
          <a
            href={personal.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personal.location)}`}
            target="_blank"
            rel="noreferrer"
            title={`View ${personal.location} on Google Maps`}
            className="group mt-2 flex items-start gap-1.5 text-sm font-medium leading-snug text-ink transition-colors hover:text-accent"
          >
            <MapPin size={16} className="mt-0.5 shrink-0 text-accent transition-transform group-hover:scale-110" aria-hidden="true" />
            <span className="group-hover:underline underline-offset-2">{personal.location}</span>
          </a>
          <p className="mt-1 font-mono text-xs text-muted-foreground">Tamil Nadu, India</p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-space scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="01 — About" eyebrow="Curious by nature" title="Curious by nature. Practical by design." />
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr] min-w-0">
          <div className="journal-surface flex flex-col justify-between rounded-2xl border border-border p-5 sm:p-8 min-w-0">
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-ink sm:text-base sm:leading-8">{personal.aboutParagraph1}</p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">{personal.aboutParagraph2}</p>
            </div>
            <div className="mt-6 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Languages size={15} className="text-accent shrink-0" aria-hidden="true" />
                  <span className="font-medium text-ink">Languages:</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {personal.languages.map((lang, idx) => (
                    <span key={lang.name} className="inline-flex items-center gap-1">
                      <span className="text-ink">{lang.name}</span>
                      <span className="text-[11px] text-muted-foreground">({lang.level})</span>
                      {idx < personal.languages.length - 1 ? <span className="text-border">·</span> : null}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 min-w-0">
            <div>
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-accent">
                <span className="font-semibold">Education</span>
                <span className="mx-2 font-normal text-muted-foreground/40">·</span>
                <span className="text-muted-foreground">The Foundation</span>
              </p>
              <h3 className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-ink">The foundation behind the work.</h3>
            </div>
            <div className="space-y-3 min-w-0">
              {personal.education.map((item, index) => (
                <div key={index} className="journal-surface flex gap-3.5 sm:gap-4 rounded-xl border border-border p-4 sm:p-5 min-w-0">
                  <GraduationCap size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h4 className="text-sm font-semibold text-ink leading-snug break-words">{item.degree}</h4>
                      <span className="font-mono text-[11px] text-muted-foreground shrink-0">{item.period}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed break-words">{item.institution}</p>
                    <p className="mt-1.5 font-mono text-xs font-medium text-accent">{item.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border/70 bg-paper/50 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="02 — Skills" eyebrow="Tools of the trade" title="Technology, in context." />
        <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 min-w-0">
          {skills.map((group) => (
            <div key={group.category} className="border-t border-border py-4 sm:py-5 min-w-0">
              <h3 className="font-mono text-xs uppercase tracking-[0.11em] text-muted-foreground">{group.category}</h3>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                {group.items.map((skill, index) => (
                  <li
                    key={`${skill}-${index}`}
                    className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/40 sm:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  const [isZoomed, setIsZoomed] = useState(false);

  if (project.image) {
    return (
      <>
        <div
          onClick={() => setIsZoomed(true)}
          className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-border bg-paper/60 p-1.5 transition-all duration-200 hover:border-accent/40 sm:p-2"
        >
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            className="block h-auto max-h-[500px] w-full rounded-lg object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.01]"
          />
          <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-border/80 bg-surface/90 px-2.5 py-1 text-[11px] font-mono font-medium text-ink opacity-0 shadow-sm backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
            <ZoomIn size={13} className="text-accent" aria-hidden="true" />
            <span>Click to enlarge</span>
          </div>
        </div>

        <AnimatePresence>
          {isZoomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomed(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={`Expanded view of ${project.title}`}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] max-w-6xl overflow-hidden rounded-2xl border border-border/50 bg-surface p-2 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.title}
                  </span>
                  <button
                    onClick={() => setIsZoomed(false)}
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-ink"
                    aria-label="Close enlarged image"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-center justify-center p-2">
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }
  return (
    <div role="img" aria-label={project.imageAlt} className="journal-lines flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-paper p-4 sm:p-6">
      <div className="flex items-center gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-accent/55" /><i className="size-2 rounded-full bg-ink/20" /><i className="size-2 rounded-full bg-ink/20" /></div>
      <div className="grid gap-2" aria-hidden="true">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{project.category}</span>
        <span className="max-w-[28ch] text-xl font-medium text-ink/75">{project.title}</span>
      </div>
      <span className="self-end font-mono text-[10px] text-muted-foreground">ENTRY {String(project.id).padStart(2, "0")} · {project.date}</span>
    </div>
  );
}

function ProjectLinks({ project }) {
  const hasDemo = Boolean(project.demo && project.demo.trim() !== "");
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      <SocialLink href={project.github} label="GitHub Repository" icon={Github} />
      {hasDemo ? <SocialLink href={project.demo} label="Live Demo" icon={ExternalLink} /> : null}
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className="journal-surface flex flex-col justify-between overflow-hidden rounded-2xl border border-border">
      <div>
        <div className="p-4 pb-0"><ProjectPreview project={project} /></div>
        <div className="p-5 sm:p-6 pb-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Project {String(index + 1).padStart(2, "0")} · {project.category}</p>
            <span className="font-mono text-[10px] text-muted-foreground">{project.date}</span>
          </div>
          <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.shortDescription}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies used in ${project.title}`}>
            {project.technologies.map((technology, itemIndex) => (
              <li
                key={`${technology}-${itemIndex}`}
                className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/20"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="p-5 sm:p-6 pt-2">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="work" className="section-space scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="03 — Projects" eyebrow="Engineering notebook" title="What I’ve built." />
        <p className="mb-6 sm:mb-8 max-w-[65ch] text-sm leading-6 text-muted-foreground sm:text-base">
          A collection of practical projects across mobile applications, web platforms, AI integrations, and data-driven systems.
        </p>
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 min-w-0">
          {projects.map((project, projectIndex) => (
            <ProjectCard key={project.id} project={project} index={projectIndex} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border/70 bg-paper/50 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="04 — Experience" eyebrow="Beyond the classroom" title="Learning through real work." />
        <div className="grid gap-4 min-w-0">
          {experience.map((item, index) => (
            <article key={`${item.company}-${index}`} className="journal-surface grid gap-3 sm:gap-4 rounded-2xl border border-border p-5 sm:grid-cols-[1fr_auto] sm:items-start sm:p-7 min-w-0">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent flex flex-wrap items-center gap-1.5">
                  <span>{item.dates}</span>
                  <span className="text-border">·</span>
                  <span>{item.location}</span>
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{item.company}</p>
                <p className="mt-3 sm:mt-4 max-w-[70ch] text-sm leading-relaxed sm:leading-6 text-ink/85">{item.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tools.map((tool, toolIndex) => (
                    <li key={`${tool}-${toolIndex}`} className="rounded-full border border-border bg-surface px-2.5 sm:px-3 py-1 font-mono text-[10px] text-muted-foreground">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <BriefcaseBusiness size={20} className="text-accent shrink-0 hidden sm:block" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section-space scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="05 — Certifications" eyebrow="Continuous learning" title="What I’ve learned along the way." />
        <div className="grid gap-4 md:grid-cols-2 min-w-0">
          {certifications.map((item, index) => (
            <article key={`${item.title}-${index}`} className="journal-surface flex gap-3.5 sm:gap-4 rounded-xl border border-border p-4.5 sm:p-6 min-w-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"><GraduationCap size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Certification</p>
                <h3 className="mt-1 font-semibold text-ink text-sm sm:text-base break-words">{item.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{item.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-20 border-t border-border/70 bg-paper/50 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="06 — Achievements" eyebrow="Milestones & participation" title="Where I put ideas to the test." />
        <div className="grid gap-4 md:grid-cols-2 min-w-0">
          {achievements.map((item, index) => (
            <article key={`${item.title}-${index}`} className="journal-surface flex gap-3.5 sm:gap-4 rounded-xl border border-border p-4.5 sm:p-6 min-w-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"><Award size={18} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-accent">Technical Event</p>
                <h3 className="mt-1 font-semibold text-ink text-sm sm:text-base break-words">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{item.organization}</p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed sm:leading-6 text-ink/80">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    if (!name || !email || !message) {
      setStatus({ state: "error", message: "Please fill in your name, email, and message." });
      return;
    }

    setStatus({ state: "loading", message: "Sending your message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          state: "success",
          message: "Thank you! Your message has been sent directly to Balaji.",
        });
        form.reset();
      } else {
        setStatus({
          state: "error",
          message: data.error || "Failed to send message. Please try again or email directly.",
        });
      }
    } catch (err) {
      console.error("Contact form submission error:", err);
      setStatus({
        state: "error",
        message: "Network error. Please try again or email directly at balajimurugan1708@gmail.com.",
      });
    }
  }

  return (
    <section id="contact" className="section-space scroll-mt-20 border-t border-border/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 min-w-0">
        <SectionHeading section="07 — Contact" eyebrow="Open to conversation" title="Let’s start a conversation." />
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] min-w-0">
          <div className="journal-surface rounded-2xl border border-border p-5 sm:p-8 min-w-0">
            <h3 className="text-xl font-semibold text-ink">Have a project in mind?</h3>
            <p className="mt-2.5 max-w-[48ch] text-sm leading-6 text-muted-foreground">Have a project idea, opportunity, or simply want to connect? Feel free to reach out.</p>
            <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
              <SocialLink href={`mailto:${personal.email}`} label={personal.email} icon={Mail} />
              <SocialLink href={`tel:${personal.phone.replace(/\s+/g, "")}`} label={personal.phone} icon={Phone} />
              <SocialLink href={personal.github} label="GitHub" icon={Github} />
              <SocialLink href={personal.linkedin} label="LinkedIn" icon={Linkedin} />
            </div>
            <a
              href={personal.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(personal.location)}`}
              target="_blank"
              rel="noreferrer"
              title={`View ${personal.location} on Google Maps`}
              className="group mt-5 sm:mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent break-words"
            >
              <MapPin size={16} className="text-accent shrink-0 transition-transform group-hover:scale-110" aria-hidden="true" />
              <span className="group-hover:underline underline-offset-2">{personal.location}</span>
            </a>
          </div>
          <form onSubmit={handleSubmit} className="journal-surface rounded-2xl border border-border p-5 sm:p-8 min-w-0">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-ink">
                Name
                <input required name="name" autoComplete="name" placeholder="Your name" className="min-h-11 rounded-lg border border-input bg-background/70 px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-ink">
                Email
                <input required name="email" type="email" autoComplete="email" placeholder="you@example.com" className="min-h-11 rounded-lg border border-input bg-background/70 px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </label>
            </div>
            <label className="mt-4 grid gap-2 text-sm font-medium text-ink">
              Message
              <textarea required name="message" rows={4} placeholder="What would you like to talk about?" className="resize-y rounded-lg border border-input bg-background/70 px-3 py-2.5 font-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </label>
            <Button
              type="submit"
              disabled={status.state === "loading"}
              className="mt-4 min-h-11 rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90 disabled:opacity-60"
            >
              {status.state === "loading" ? "Sending..." : "Send Message"}
              <Send size={15} aria-hidden="true" />
            </Button>
            {status.state === "success" && (
              <p aria-live="polite" role="status" className="mt-3 text-xs font-medium text-emerald-600">
                ✓ {status.message}
              </p>
            )}
            {status.state === "error" && (
              <p aria-live="polite" role="alert" className="mt-3 text-xs font-medium text-red-600">
                ⚠ {status.message}
              </p>
            )}
            {status.state === "loading" && (
              <p aria-live="polite" role="status" className="mt-3 text-xs text-muted-foreground">
                Sending your message directly via Resend...
              </p>
            )}
            {status.state === "idle" && (
              <p className="mt-3 text-xs text-muted-foreground">
                Your message is delivered directly to balajimurugan1708@gmail.com with an auto-generated context subject.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/70 bg-paper/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className="text-sm font-semibold text-ink">{personal.name}</a>
          <p className="mt-0.5 text-xs text-muted-foreground">{personal.degree} · Building, learning, and documenting through practical projects.</p>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <SocialLink href={personal.github} label="GitHub" icon={Github} compact />
          <SocialLink href={personal.linkedin} label="LinkedIn" icon={Linkedin} compact />
          <SocialLink href={`mailto:${personal.email}`} label="Email" icon={Mail} compact />
        </div>
        <p className="font-mono text-[10px] text-muted-foreground">© 2026 {personal.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 350);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="paper-atmosphere min-h-screen max-w-full overflow-x-hidden">
      <Navbar />
      <main className="min-w-0 max-w-full overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {showTop && (
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            className="fixed bottom-4 right-4 z-40 grid size-10 place-items-center rounded-full border border-border bg-surface/90 text-ink shadow-soft backdrop-blur transition-colors hover:text-accent sm:bottom-6 sm:right-6 sm:size-11"
          >
            <ArrowUpRight size={17} aria-hidden="true" />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
