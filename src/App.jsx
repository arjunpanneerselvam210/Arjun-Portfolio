"use strict";
import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { Database, Workflow, Boxes, Cpu, Puzzle, Cable, Network, ArrowDown, ArrowUp, Braces, Check, Code2, Copy, Download, Github, GraduationCap, Layers, Linkedin, Mail, MapPin, Menu, Monitor, Moon, Server, Sparkles, Sun, TerminalSquare, Wrench, X } from "lucide-react";
import { education, logos, nav, personal, profiles, skills, slug } from "./data";
import { Counter, GlassCard, GlassModal, Reveal, SectionHead } from "./ui";
const profileIcons = { gfg: Braces, codechef: Code2 };
const Terminal = lazy(() => import("./Terminal"));
const aboutCards = [
  { title: "Software Development", icon: Code2, detail: "Building reliable software with Java and object-oriented design." },
  { title: "Problem Solving", icon: Braces, detail: "Practicing data structures and algorithms through coding challenges." },
  { title: "Full-Stack Development", icon: Layers, detail: "Connecting web interfaces with Java APIs." },
  { title: "Backend Engineering", icon: Server, detail: "Exploring API design and how software systems work." },
  { title: "Linux Environments", icon: TerminalSquare, detail: "Working with Linux environments and command-line tools." },
  { title: "Continuous Learning", icon: Sparkles, detail: "Growing through experimentation and consistent practice." }
];
const categoryIcons = [Code2, Monitor, Server, Braces, Wrench, TerminalSquare];
const conceptIcons = {
  SQL: Database,
  "Data Structures and Algorithms": Workflow,
  "Object-Oriented Programming": Boxes,
  "Database Management Systems": Database,
  "Computer Networks": Network,
  "Operating Systems": Cpu,
  "Problem Solving": Puzzle,
  "REST APIs": Cable
};
function SkillIcon({skill}) {
  const Icon = conceptIcons[skill];
  if (Icon) return <Icon size={17} className="accent" aria-hidden="true" />;
  return <img src={"/images/skills/" + logos[skill] + ".svg"} width="18" height="18" loading="lazy" alt="" />;
}
const Mark = () => <img className="mark" src="/images/mark.svg" width="38" height="38" alt="" />;
const External = ({ href, children, className, label }) => <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>;
function HeroArt({ light }) {
  return <div className="hero-art" onPointerMove={(event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--art-x", ((event.clientX - bounds.left) / bounds.width - 0.5) * 14 + "px");
    event.currentTarget.style.setProperty("--art-y", ((event.clientY - bounds.top) / bounds.height - 0.5) * 14 + "px");
  }} onPointerLeave={(event) => {
    event.currentTarget.style.removeProperty("--art-x");
    event.currentTarget.style.removeProperty("--art-y");
  }}>
    <div className="frame-top"><span><i /> IDENTITY</span><span>PORTFOLIO</span></div>
    <div className="art-field">
      {personal.portrait ? <img className="portrait" src={light ? personal.lightPortrait : personal.portrait} alt="Arjun Selvam in formal attire" fetchPriority="high" /> : <div className="art-canvas" aria-hidden="true">
          <div className="orbit orbit-outer" /><div className="orbit orbit-inner" /><div className="orbit-dashed" />
          <span className="orbit-point" /><div className="axis axis-x" /><div className="axis axis-y" />
          <div className="art-emblem"><Code2 size={72} aria-hidden="true" /></div>
        </div>}
    </div>
    <div className="frame-bottom"><span>ARJUN SELVAM</span><span>COMPUTER SCIENCE & ENGINEERING</span></div>
  </div>;
}
function CodingJourney() {
  const [counts, setCounts] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/solved", {signal: controller.signal});
        if (!response.ok) throw Error("Counts unavailable");
        const latest = await response.json();
        if (!controller.signal.aborted) setCounts(previous => ({...previous, ...latest}));
      } catch {
        if (!controller.signal.aborted) setCounts(previous => previous ?? {});
      }
    }
    refresh();
    const timer = setInterval(refresh, 15 * 60 * 1000);
    return () => {controller.abort(); clearInterval(timer)};
  }, []);
  const [state, setState] = useState({ loaded: false });
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("https://api.github.com/users/arjunpanneerselvam210", { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8e3)]) });
        if (!response.ok) throw new Error("Profile unavailable");
        const data = await response.json();
        if (typeof data.public_repos !== "number" || typeof data.followers !== "number") throw new Error("Statistics unavailable");
        if (!controller.signal.aborted) setState({ loaded: true, data });
      } catch {
        if (!controller.signal.aborted) setState({ loaded: true });
      }
    }
    void load();
    return () => controller.abort();
  }, []);
  return <section className="section shell" id="coding-profiles"><SectionHead eyebrow="Coding Profiles" title="Coding Journey" />
    <Reveal className="profile-grid">{profiles.map((profile) => {
    const Icon = profileIcons[profile.command];
    return <GlassCard key={profile.name} className="profile-card">
      <span className="tile-icon" style={{ color: profile.color }}>{profile.name === "GitHub" ? <Github size={21} /> : Icon ? <Icon size={21} /> : <img src="/images/leetcode.svg" width="22" height="22" alt="" />}</span>
      <h3>{profile.name}</h3><p>{profile.detail}</p>
      {profile.name !== "GitHub" && (counts === null
        ? <div className="skeleton" aria-label="Loading solved count" />
        : counts[profile.command]
          ? <div className="solved-total"><strong><Counter value={counts[profile.command].count} /></strong> problems solved</div>
          : <small>Solved count currently unavailable</small>)}
      {profile.name === "GitHub" && (!state.loaded ? <div className="skeleton" aria-label="Loading GitHub statistics" /> : state.data && <>
        <div className="profile-stats"><span><strong><Counter value={state.data.public_repos} /></strong> Repositories</span><span><strong><Counter value={state.data.followers} /></strong> Followers</span></div>
      </>)}
      <External className="button" href={profile.url}>Visit Profile</External>
    </GlassCard>;
  })}</Reveal>
  </section>;
}
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") ?? "dark");
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("home");
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(null);
  const [copy, setCopy] = useState("");
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: light)");
    const apply = () => {
      const resolved = theme === "system" ? (system.matches ? "light" : "dark") : theme;
      document.documentElement.dataset.theme = resolved;
      setLight(resolved === "light");
    };
    apply();
    system.addEventListener("change", apply);
    localStorage.setItem("portfolio-theme", theme);
    return () => system.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    const update = () => {
      const current = [...nav].reverse().find((label) => {
        const section = document.getElementById(slug(label));
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.36;
      });
      setActive(current ? slug(current) : "home");
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (reduced) return;
    let cleanup;
    let disposed = false;
    void import("./scroll").then(({ setupScroll }) => {
      if (!disposed) cleanup = setupScroll();
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduced]);
  const toggleTheme = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  const viewResume = () => setModal("resume");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopy("Email copied");
    } catch {
      setCopy("Copy unavailable. Select the email address to copy it.");
    }
  };
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    <header className="nav-wrap"><nav className="glass navbar" aria-label="Main navigation" onKeyDown={(event) => {
    if (event.key === "Escape" && menu) {
      setMenu(false);
      document.getElementById("menu-toggle")?.focus();
    }
  }}>
      <a className="brand" href="#home" onClick={() => setMenu(false)}><Mark /><span>Arjun Selvam</span></a>
      <div className={"nav-links" + (menu ? " open" : "")} id="navigation-links">{nav.map((label) => <a key={label} href={"#" + slug(label)} aria-current={active === slug(label) ? "location" : void 0} onClick={() => setMenu(false)}>{label}</a>)}</div>
      <div className="nav-actions">
        <button className="icon-button" onClick={toggleTheme} aria-label="Switch color theme" title="Switch color theme"><Sun className="sun" size={18} /><Moon className="moon" size={18} /></button>
        {personal.resume && <a className="button nav-resume" href={personal.resumeDownload} target="_blank" rel="noopener noreferrer"><Download size={15} /> Résumé</a>}
        <button id="menu-toggle" className="icon-button menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="navigation-links" onClick={() => setMenu(!menu)}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </nav></header>

    <main id="main">
      <section id="home" className="hero">
        <div className="shell">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <span className="eyebrow"><span className="eyeline" /> HELLO, I’M</span>
              <h1>Arjun <span>Selvam</span></h1>
              <p className="hero-title">{personal.title}</p>
              <p className="hero-description">{personal.introduction}</p>
              <div className="hero-actions">
                {personal.resume ? <><a className="button primary" href={personal.resumeDownload} target="_blank" rel="noopener noreferrer"><Download size={17} /> Download Résumé</a><button className="button" onClick={viewResume}>View Résumé</button></> : <a className="button primary" href="#contact"><Mail size={17} /> Contact Me</a>}
                {personal.resume && <a className="button" href="#contact">Contact Me</a>}
              </div>
            </motion.div>
            <HeroArt light={light} />
          </div>
          <div className="hero-foot"><span><MapPin size={14} /> {personal.location}</span><span>Building reliable software. Solving complex problems.</span><a href="#about" aria-label="Scroll to About"><ArrowDown size={17} /></a></div>
        </div>
      </section>

      <section className="section shell" id="about"><SectionHead eyebrow="About" title="About Me" />
        <Reveal className="about-grid">
          <GlassCard className="bio">
            <h3>Computer Science & Engineering</h3>
            <p>I’m Arjun Selvam, a Computer Science and Engineering undergraduate at Karpagam College of Engineering, Coimbatore.</p>
            <p>I’m interested in software engineering, full-stack and backend development, data structures and algorithms, and modern computing technologies. I explore Java, object-oriented programming, web development, API development and Linux.</p>
            <p>My goal is to become a full-stack engineer who builds scalable, maintainable software. I enjoy understanding how systems work and improving my problem-solving skills through consistent practice.</p>
            <span className="location"><MapPin size={15} /> {personal.location}</span>
          </GlassCard>
          <div className="about-cards">{aboutCards.map(({ title, detail, icon: Icon }) => <GlassCard key={title}><Icon size={21} className="accent" /><h3>{title}</h3><p>{detail}</p></GlassCard>)}</div>
        </Reveal>
      </section>

      <section className="section shell" id="skills"><SectionHead eyebrow="Skills" title="Technical Arsenal" />
        <Reveal className="skills-grid">{Object.entries(skills).map(([name, list], index) => {
    const Icon = categoryIcons[index];
    return <GlassCard key={name}><h3><Icon size={21} className="accent" />{name}</h3><ul className="skills-list">{list.map((skill) => <li key={skill} title={skill}><SkillIcon skill={skill} />{skill}</li>)}</ul></GlassCard>;
  })}</Reveal>
      </section>

      <section className="section shell" id="education"><SectionHead eyebrow="Education" title="Academic Journey" />
        <div className="timeline">{education.map((item) => {
          const Entry = item.exams ? "div" : Reveal;
          const Card = item.exams ? "article" : GlassCard;
          return <Entry className={item.exams ? "timeline-item school-entry" : "timeline-item"} key={item.institution}>
            <span className="timeline-icon"><GraduationCap size={21} /></span>
            <Card className={item.exams ? "glass school-card" : ""}>
          <div className="education-top"><span className="badge">{item.status}</span>{item.duration && <span>{item.duration}</span>}</div>
          <h3>{item.institution}</h3><p>{item.degree}</p>{item.detail && <p className="location"><MapPin size={14} />{item.detail}</p>}
          {item.exams ? <dl className="exam-results">{item.exams.map(({ name, mark, date }) =>
            <div className="exam-row" key={name}><dt>{name}</dt><dd>- {mark}</dd><dd>{date}</dd></div>
          )}</dl> : <div className="results">{item.results.map(result => <strong key={result}>{result}</strong>)}</div>}
        </Card></Entry>;
        })}</div>
      </section>


      <CodingJourney />
      <section className="section shell terminal-section" aria-label="Interactive developer terminal"><Reveal><Suspense fallback={<div className="glass skeleton" aria-label="Loading terminal" />}><Terminal toggleTheme={toggleTheme} resume={viewResume} /></Suspense></Reveal></section>

      <section className="section shell" id="contact"><Reveal className="contact-wrap glass">
        <SectionHead eyebrow="Contact" title="Let’s Build Something Together.">I’m always interested in connecting with developers, exploring new opportunities and learning from exciting technologies. Feel free to reach out.</SectionHead>
        <div className="contact-grid">
          <GlassCard><Mail size={21} className="accent" /><h3>Email</h3><a className="email" href={"mailto:" + personal.email}>{personal.email}</a><div className="contact-actions"><a className="button primary" href={"mailto:" + personal.email}>Send Email</a><button className="icon-button" onClick={copyEmail} aria-label="Copy email address">{copy === "Email copied" ? <Check size={17} /> : <Copy size={17} />}</button></div><span className="copy-status" role="status">{copy}</span></GlassCard>
          <GlassCard><Linkedin size={21} className="accent" /><h3>LinkedIn</h3><External href={personal.linkedin}>Connect on LinkedIn</External></GlassCard>
          <GlassCard><MapPin size={21} className="accent" /><h3>Location</h3><p>{personal.location}</p></GlassCard>
        </div>
      </Reveal></section>
    </main>

    <footer className="shell footer">
      <div className="footer-top"><a href="#home" className="brand"><Mark /><span>Arjun Selvam<small>{personal.title}</small></span></a>
        <a href="#home" className="icon-button" aria-label="Back to Top"><ArrowUp size={17} /></a>
      </div>
      <div className="footer-bottom"><span>Designed with precision. Built with passion.</span></div>
    </footer>

    {modal && <GlassModal title="Arjun Selvam · Résumé" close={() => setModal(null)}>
      <><iframe title="Arjun Selvam résumé PDF" src={personal.resumePreview} /><div className="modal-actions"><External href={personal.resume} className="button">Open PDF</External><a className="button primary" href={personal.resumeDownload} target="_blank" rel="noopener noreferrer"><Download size={16} /> Download PDF</a></div></>
    </GlassModal>}
  </>;
}
