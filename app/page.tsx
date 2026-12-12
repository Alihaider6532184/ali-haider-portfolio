"use client";

import { FormEvent, useEffect, useState } from "react";
import { projects, Project, ProjectCategory, site, skillGroups } from "@/lib/site-config";

type IconName = "arrow" | "github" | "linkedin" | "download" | "external" | "menu" | "close" | "spark" | "mail" | "pin" | "check";
function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.3 13.3 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 2.8 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></>,
    external: <><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>, close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const navItems = [["About", "about"], ["Experience", "experience"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]];
const categories: ("All" | ProjectCategory)[] = ["All", "AI Engineering", "Full-Stack", "Automation", "Computer Vision"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<(typeof categories)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formState, setFormState] = useState<"idle" | "sent">("idle");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!selectedProject) return;
    const closeOnEscape = (e: KeyboardEvent) => { if (e.key === "Escape") setSelectedProject(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.categories.includes(activeFilter));
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!site.email) return;
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(`From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setFormState("sent");
  };

  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
    <header className="site-header">
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label="Ali Haider home"><span className="mark">a<span>.</span></span><span>Ali Haider</span></a>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a className="nav-home" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <div className="mobile-actions">
            <a className="button button-muted" href={site.github} target="_blank" rel="noreferrer"><Icon name="github"/> GitHub <Icon name="external" size={13}/></a>
            <ResumeLink className="button button-primary"/>
          </div>
        </nav>
        <div className="nav-actions">
          <a className="github-nav" href={site.github} target="_blank" rel="noreferrer"><Icon name="github"/> <span>GitHub</span></a>
          <ResumeLink className="button button-primary resume-nav"/>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><Icon name={menuOpen ? "close" : "menu"} size={20}/></button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-grid" aria-hidden="true"/><div className="hero-glow" aria-hidden="true"/>
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="eyebrow-line"/> AI ENGINEER <span className="eyebrow-dot">/</span> PAKISTAN</div>
          <h1>Building intelligent<br/>systems that <span className="text-gradient">solve<br className="desktop-br"/> real problems.</span></h1>
          <p className="hero-lede">I build AI-powered applications, LLM systems, and full-stack products—turning complex ideas into practical, production-minded software.</p>
          <p className="hero-roles">AI Engineer <i/> Full-Stack Developer <i/> AI Automation</p>
          <div className="hero-ctas"><a className="button button-primary button-large" href="#projects">Explore my work <Icon name="arrow"/></a><a className="button button-outline button-large" href="#contact">Let’s connect</a></div>
          <div className="hero-meta"><div className="availability"><span className="availability-dot"/><span>Open to thoughtful conversations</span></div><span className="meta-separator">/</span><a href={site.github} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={12}/></a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="external" size={12}/></a></div>
        </div>
        <HeroVisual/>
        <div className="hero-index"><span>01</span><span className="hero-index-line"/><span>07</span></div>
      </section>

      <section className="intro-strip" aria-label="Professional summary"><div className="section-wrap intro-inner"><span className="intro-label">WORKING ACROSS</span><span>AI engineering</span><b>·</b><span>Product development</span><b>·</b><span>Intelligent automation</span><span className="intro-location"><Icon name="pin" size={14}/> Pakistan</span></div></section>

      <section className="section section-wrap about-section" id="about">
        <SectionHeading index="01" label="A little context" title={<>Engineering at the intersection<br className="desktop-br"/> of <span className="muted-title">AI and software.</span></>} />
        <div className="about-grid"><div className="about-lede"><p>I’m a Computer Science graduate-in-progress at <strong>FAST NUCES</strong>, with hands-on experience building AI-powered applications, backend systems, and automation workflows.</p><p>My work spans conversational AI, retrieval-augmented generation, intelligent CRM systems, medical AI, and LLM-powered productivity tools.</p></div><div className="about-detail"><p>At PITB, I’ve contributed to conversational systems involving document retrieval, embeddings, vector databases, and real-time streaming. Alongside that, I’ve built independent products and automation solutions that address practical business problems.</p><p>I enjoy taking ideas from architecture to implementation, building reliable systems, and exploring how AI can make software more useful.</p><a className="text-link" href="#experience">A closer look at my experience <Icon name="arrow" size={14}/></a></div></div>
        <div className="discipline-row"><Discipline index="01" title="AI engineering" desc="LLMs, retrieval systems, and applied ML."/><Discipline index="02" title="Full-stack development" desc="From product interfaces to reliable APIs."/><Discipline index="03" title="Intelligent automation" desc="Practical workflows that connect tools and data."/></div>
      </section>

      <section className="section experience-section" id="experience"><div className="section-wrap"><SectionHeading index="02" label="Experience" title={<>Built close to the <span className="muted-title">problem.</span></>} subtitle="Hands-on engineering across applied AI, real-time applications, and dependable data workflows."/>
        <div className="experience-list">
          <article className="experience-item"><div className="exp-date"><span>JUL — SEP 2026</span><span className="exp-kind">INTERNSHIP</span></div><div className="exp-main"><div className="exp-title-row"><div><h3>AI/ML Engineering Intern</h3><p className="exp-org">Punjab Information Technology Board <span>(PITB)</span></p></div><span className="exp-arrow"><Icon name="arrow"/></span></div><p className="exp-summary">Contributed to document retrieval and real-time conversational AI work for a browser-based assistant.</p><ul className="exp-bullets"><li>Developed document retrieval workflows with normalized text and 2,400-character chunks using 300-character overlap.</li><li>Worked with embeddings, PostgreSQL, and pgvector for semantic retrieval, with similarity-thresholded context assembly.</li><li>Contributed to streaming conversations using Next.js, React, Node.js, TypeScript, and WebSockets.</li><li>Implemented request validation and cancellation handling; worked on first-text, first-audio, and total-turn latency measurements.</li></ul><div className="tag-list"><span>RAG</span><span>pgvector</span><span>Next.js</span><span>WebSockets</span><span>TypeScript</span></div></div></article>
          <article className="experience-item"><div className="exp-date"><span>FREELANCE</span><span className="exp-kind">DATA & AUTOMATION</span></div><div className="exp-main"><div className="exp-title-row"><div><h3>Data & Automation Developer</h3><p className="exp-org">Scavio <span>· Independent engagement</span></p></div><span className="exp-arrow"><Icon name="arrow"/></span></div><p className="exp-summary">Built reliable API integrations and data automation workflows for recurring business processes.</p><ul className="exp-bullets"><li>Built n8n API workflows with pagination, cursor management, record-ID deduplication, retries, and persistence.</li><li>Integrated Google Sheets and Slack with structured JSON outputs and schema validation.</li><li>Developed baseline-versus-current comparisons with normalized values, unknown handling, and threshold-based variance detection.</li></ul><div className="tag-list"><span>n8n</span><span>API integrations</span><span>Google Sheets</span><span>Slack</span><span>Data quality</span></div></div></article>
        </div></div></section>

      <section className="section section-wrap projects-section" id="projects"><SectionHeading index="03" label="Selected work" title={<>Some things I’ve <span className="muted-title">put into the world.</span></>} subtitle="A closer look at applied AI, useful software, and experiments that made it out of the notebook."/>
        <div className="project-toolbar"><div className="project-count"><span className="count-dot"/> {String(filteredProjects.length).padStart(2,"0")} PROJECTS</div><div className="filter-list" role="group" aria-label="Filter projects">{categories.map((c)=><button key={c} className={`filter-chip ${activeFilter===c?"active":""}`} onClick={()=>setActiveFilter(c)}>{c}</button>)}</div></div>
        <div className="project-grid">{filteredProjects.map((p,index)=><ProjectCard key={p.id} project={p} featured={index<4} onDetails={()=>setSelectedProject(p)}/>)}</div>
      </section>

      <section className="section what-section"><div className="section-wrap"><SectionHeading index="04" label="How I can help" title={<>What I <span className="muted-title">build.</span></>}/><div className="build-grid"><BuildCard index="01" title="AI applications & LLM engineering" desc="RAG systems, conversational AI, LLM integration, and assistants grounded in useful context."/><BuildCard index="02" title="AI agents & automation" desc="Tool-using agents, multi-step workflows, n8n, and business process automation."/><BuildCard index="03" title="Full-stack AI products" desc="Modern frontends, backend APIs, databases, and real-time AI applications."/><BuildCard index="04" title="Computer vision & medical AI" desc="Deep learning, image classification, explainability, and medical AI exploration."/></div></div></section>

      <section className="section section-wrap skills-section" id="skills"><SectionHeading index="05" label="Tools I reach for" title={<>A working <span className="muted-title">toolkit.</span></>} subtitle="A practical set of technologies I’ve used across projects and engineering work. Experience varies by tool and context."/><div className="skills-grid">{skillGroups.map((group,i)=><div className="skill-group" key={group.title}><div className="skill-heading"><span className="skill-index">0{i+1}</span><div><h3>{group.title}</h3><p>{group.note}</p></div></div><div className="skill-pills">{group.skills.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></section>

      <section className="contact-section" id="contact"><div className="contact-orbit" aria-hidden="true"><div/><div/><div/></div><div className="section-wrap contact-wrap"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE NEXT BUILD</div><h2>Have an interesting<br/><span className="text-gradient">problem to solve?</span></h2><p>I’m interested in building meaningful AI products, collaborating with ambitious teams, and finding places where thoughtful engineering can make a real impact.</p><div className="contact-links"><a href={site.linkedin} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Icon name="linkedin"/></span><span><b>LinkedIn</b><small>Let’s connect professionally</small></span><Icon name="arrow" size={15}/></a><a href={site.github} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Icon name="github"/></span><span><b>GitHub</b><small>Explore the code</small></span><Icon name="arrow" size={15}/></a>{site.email&&<a href={`mailto:${site.email}`}><span className="contact-link-icon"><Icon name="mail"/></span><span><b>Email</b><small>{site.email}</small></span><Icon name="arrow" size={15}/></a>}</div></div>
          <form className="contact-form" onSubmit={handleSubmit}><div className="form-head"><span>START A CONVERSATION</span><span className="form-spark"><Icon name="spark"/></span></div><label>Your name<input name="name" type="text" placeholder="How should I address you?" required/></label><label>Email address<input name="email" type="email" placeholder="you@company.com" required/></label><label>What’s on your mind?<textarea name="message" rows={4} placeholder="Tell me a little about the problem you’re solving…" required/></label>{site.email?<button className="button button-primary form-submit" type="submit">{formState==="sent"?"Opening your email app…":"Prepare a message"}<Icon name={formState==="sent"?"check":"arrow"}/></button>:<div className="form-config"><span className="config-icon"><Icon name="mail" size={14}/></span><p>Contact form setup needed.<br/><span>Add an email address in <code>lib/site-config.ts</code> to enable messages.</span></p></div>}</form>
        </div><div className="contact-bottom section-wrap"><span>GOOD IDEAS START WITH A CONVERSATION.</span><span>LET’S BUILD SOMETHING INTELLIGENT <b>↗</b></span></div></section>
    </main>

    <footer className="site-footer"><div className="section-wrap footer-top"><a className="wordmark" href="#home"><span className="mark">a<span>.</span></span><span>Ali Haider</span></a><p>AI Engineer <i/> Full-Stack AI Developer</p><div className="footer-social"><a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github"/></a><a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin"/></a></div></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Ali Haider. Built with intent.</span><nav aria-label="Footer navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav><a className="back-top" href="#home">BACK TO TOP ↑</a></div></footer>

    {selectedProject&&<div className="modal-backdrop" role="presentation" onClick={(e)=>{if(e.target===e.currentTarget)setSelectedProject(null)}}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={()=>setSelectedProject(null)} aria-label="Close project details"><Icon name="close"/></button><div className="modal-visual"><ProjectVisual type={selectedProject.visual}/></div><p className="modal-kicker">{selectedProject.number} / {selectedProject.eyebrow}</p><h2 id="modal-title">{selectedProject.name}</h2><p className="modal-description">{selectedProject.description}</p>{selectedProject.stack.length>0&&<><h3>Technologies</h3><div className="tag-list modal-tags">{selectedProject.stack.map(s=><span key={s}>{s}</span>)}</div></>}{selectedProject.highlights.length>0&&<><h3>Project notes</h3><ul className="modal-highlights">{selectedProject.highlights.map(x=><li key={x}>{x}</li>)}</ul></>}<div className="modal-actions">{selectedProject.live&&<a className="button button-primary" href={selectedProject.live} target="_blank" rel="noreferrer">Visit live project <Icon name="external" size={14}/></a>}{selectedProject.github&&<a className="button button-outline" href={selectedProject.github} target="_blank" rel="noreferrer"><Icon name="github" size={14}/> Repository</a>}</div></section></div>}
  </>;
}

function ResumeLink({className=""}:{className?:string}){return site.resumeUrl?<a className={className} href={site.resumeUrl} download><Icon name="download" size={15}/> Resume</a>:<span className={`${className} resume-unset`} title="Add a resume URL in lib/site-config.ts"><Icon name="download" size={15}/> Resume</span>}
function SectionHeading({index,label,title,subtitle}:{index:string;label:string;title:React.ReactNode;subtitle?:string}){return <div className="section-heading"><div className="heading-meta"><span>{index}</span><i/>{label}</div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>}
function Discipline({index,title,desc}:{index:string;title:string;desc:string}){return <div className="discipline"><span>{index}</span><h3>{title}</h3><p>{desc}</p><span className="discipline-arrow">↗</span></div>}
function BuildCard({index,title,desc}:{index:string;title:string;desc:string}){return <article className="build-card"><span className="build-index">{index}</span><div className={`build-art art-${index}`} aria-hidden="true"><div/><div/><div/></div><h3>{title}</h3><p>{desc}</p><span className="build-line"/></article>}
function HeroVisual(){return <div className="hero-visual" role="img" aria-label="Illustration of an AI retrieval workflow"><div className="visual-topline"><span><i/> SYSTEM MAP</span><span>01 — 04</span></div><div className="visual-stage"><div className="stage-grid"/><svg className="flow-lines" viewBox="0 0 540 380" aria-hidden="true"><path d="M110 193 C155 193 154 117 206 117"/><path d="M110 193 C157 193 158 270 206 270"/><path d="M303 117 C350 117 342 189 390 189"/><path d="M303 270 C350 270 342 189 390 189"/><path className="flow-active" d="M433 189 C475 189 472 272 504 272"/></svg><div className="flow-node node-doc"><span className="node-icon doc-icon"><i/><i/><i/></span><small>DOCUMENTS</small><b>Source data</b></div><div className="flow-node node-embed"><span className="node-icon embed-icon"><i/><i/><i/><i/><i/></span><small>EMBEDDING</small><b>Vector space</b></div><div className="flow-node node-retrieve"><span className="node-icon retrieve-icon"><i/><i/><i/></span><small>RETRIEVAL</small><b>Context search</b></div><div className="flow-node node-agent"><span className="agent-halo"><Icon name="spark" size={18}/></span><small>AI AGENT</small><b>Reason + respond</b></div><div className="flow-node node-output"><span className="output-pulse"/><small>OUTPUT</small><b>Useful answers</b></div><div className="stage-caption">Retrieval → context → response</div></div><div className="visual-footer"><span>RAG PIPELINE / CONCEPT</span><span><i className="online-dot"/> RUNNING</span></div><div className="visual-float float-one"><Icon name="spark" size={14}/><span>semantic search</span></div><div className="visual-float float-two"><span className="code-pip"/> stream <b>↗</b></div></div>}
function ProjectCard({project,featured,onDetails}:{project:Project;featured:boolean;onDetails:()=>void}){return <article className={`project-card ${featured?"project-featured":""}`}><button className="project-open" onClick={onDetails} aria-label={`View details for ${project.name}`}><div className={`project-preview preview-${project.visual}`}><ProjectVisual type={project.visual}/><span className="preview-index">{project.number} / 07</span><span className="preview-open"><Icon name="external" size={14}/></span></div><div className="project-content"><div className="project-eyebrow">{project.eyebrow}</div><div className="project-title-row"><h3>{project.name}</h3><span className="project-arrow"><Icon name="arrow" size={16}/></span></div><p>{project.description}</p><div className="project-tags">{project.stack.slice(0,4).map(t=><span key={t}>{t}</span>)}{project.stack.length===0&&<span>Details in progress</span>}</div></div></button><div className="project-links">{project.live&&<a href={project.live} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>Live <Icon name="external" size={12}/></a>}{project.github&&<a href={project.github} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>Code <Icon name="github" size={12}/></a>}<button onClick={onDetails}>Details <Icon name="arrow" size={12}/></button></div></article>}
function ProjectVisual({type}:{type:Project["visual"]}){switch(type){case "avatar":return <div className="avatar-ui"><div className="avatar-top"><span className="avatar-mark">AH</span><span>CONVERSATION <i/> LIVE</span><span>•••</span></div><div className="avatar-center"><div className="avatar-ring"><div className="avatar-face"><span/><i/><b/></div></div><span className="voice-wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/></span></div><div className="avatar-chat"><span>What can you tell me about this document?</span><b>Ask about your documents… <i>↑</i></b></div><div className="avatar-caption">VOICE SESSION <span>00:18</span></div></div>;
case "crm":return <div className="crm-ui"><div className="crm-side"><div className="crm-brand">◈ <b>leadguard</b></div><span className="crm-nav active">▦ <i>Overview</i></span><span className="crm-nav">◉ <i>Leads</i></span><span className="crm-nav">⌘ <i>Pipeline</i></span><span className="crm-nav">◷ <i>Automation</i></span><div className="crm-user"><b>AH</b><span>Ali Haider<small>Workspace</small></span></div></div><div className="crm-main"><div className="crm-head"><div><small>MONDAY, 12 OCTOBER</small><h4>Good morning, Ali</h4></div><span className="crm-avatar">AH</span></div><div className="crm-stats"><div><small>ACTIVE LEADS</small><b>1,284</b><i>↗ 12.8%</i></div><div><small>IN PIPELINE</small><b>248</b><i>↗ 8.2%</i></div><div><small>CONVERSION</small><b>18.6%</b><i>↗ 2.4%</i></div></div><div className="crm-lower"><div className="crm-chart"><div className="crm-chart-head"><b>Pipeline activity</b><small>Last 7 days⌄</small></div><div className="chart-bars">{[38,58,45,76,56,86,67,97,70,88,63,80,55,75].map((x,i)=><i key={i} style={{height:`${x}%`}}/>)}</div><div className="chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div><div className="crm-routing"><small>SMART ROUTING</small><div><span className="routing-dot blue"/>New lead <b>→</b> Emma</div><div><span className="routing-dot violet"/>Qualified <b>→</b> Adam</div><div className="routing-status"><i/> All systems active</div></div></div></div></div>;
case "patho":return <div className="patho-ui"><div className="patho-head"><span><i/> LOCAL INSTANCE</span><b>PATHO<span>·</span>ASSIST</b><span>100% OFFLINE</span></div><div className="patho-body"><div className="tissue"><div/><div/><div/><span>H&amp;E / SAMPLE 04</span></div><div className="patho-analysis"><small>ASSISTANT / CROSS-MODAL</small><p>What patterns can you identify in this tissue sample?</p><div className="patho-answer"><span><Icon name="spark" size={12}/></span><div><small>RESEARCH NOTE</small><p>Highlighted regions show a dense cellular pattern for further expert review.</p><i>LOCAL MODEL · READY</i></div></div></div></div><div className="patho-foot"><span>RESEARCH WORKSPACE</span><span>←→ LOCAL INFERENCE</span></div></div>;
case "mail":return <div className="mail-ui"><div className="mail-sidebar"><b>m<span>✳</span></b><span>✉</span><span>◷</span><span>☆</span><i/></div><div className="mail-main"><div className="mail-top"><span>INBOX <b>24</b></span><span>⌕ &nbsp; ⌘K</span><span>◷</span></div><div className="mail-item"><i className="mail-unread"/><div><b>Olivia Chen</b><small>Product partnership</small></div><span>10:42 AM</span><p>Re: Exploring a possible collaboration</p></div><div className="mail-detail"><div className="mail-subject">Exploring a possible collaboration <span>↗</span></div><div className="mail-person"><b>OC</b><span>Olivia Chen<small>to me · 10:42 AM</small></span></div><p>Hi Ali, I’ve been following your work on applied AI and wanted to share an opportunity with the team…</p><div className="ai-summary"><span><Icon name="spark" size={12}/> AI SUMMARY</span><p>Olivia is exploring a collaboration on a new applied AI project and would like to schedule a call.</p></div><div className="mail-reply">↶ &nbsp; Reply with AI <span>↗</span></div></div></div></div>;
case "lung":return <div className="lung-ui"><div className="lung-head"><span>MODEL EVALUATION / 01</span><span>EXPERIMENTAL</span></div><div className="lung-body"><div className="lung-scan"><div className="lung-core"><i/><i/></div><div className="scan-grid"/><span>CT / SAMPLE_042</span></div><div className="metrics"><div className="metric-card"><span>CNN · TEST</span><b>95.47<small>%</small></b><i>test accuracy</i><div className="metric-line"><i style={{width:"95.47%"}}/></div></div><div className="metric-card"><span>RESNET · RECORDED</span><b>99.34<small>%</small></b><i>validation accuracy</i><div className="metric-line"><i style={{width:"99.34%"}}/></div></div><div className="metric-note">Training accuracy · ResNet <b>97.16%</b></div></div></div><div className="lung-foot">MODEL RESULTS ARE EXPERIMENTAL · NOT CLINICALLY VALIDATED</div></div>;
case "dent":return <div className="generic-ui dent-ui"><span>AI / ASSISTANCE</span><div className="dent-orbit"><div/><div/><b>+</b></div><b>DentAssist</b><small>PROJECT DETAILS TO COME</small></div>;
case "pathfinder":return <div className="generic-ui pathfinder-ui"><span>SEARCH / GRAPH</span><div className="path-graph"><i/><i/><i/><i/><i/><i/><i/><svg viewBox="0 0 180 100"><path d="M12 60 50 20 91 49 130 15 168 48M12 60 55 82 91 49 128 83 168 48M50 20 55 82M130 15 128 83"/></svg></div><small>AI-PATHFINDER / GRAPH VIEW</small></div>}}
