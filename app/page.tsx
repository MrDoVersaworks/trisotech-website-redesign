"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Activity, ShieldCheck, Workflow,
  Network, Stethoscope, Landmark, Building2, ChevronDown, Menu, X, Check,
  Play, Plus, Minus, Compass, Layers3, GitBranch, Eye, Gauge, Sparkles
} from "lucide-react";

const paths = [
  { id: "decisions", number: "01", title: "Make decisions explicit", text: "Turn policies, guidelines and business rules into visible, testable assets—not logic buried in code.", link: "Explore decision automation", icon: Compass, tags: ["DMN", "FEEL", "Decision services"] },
  { id: "workflows", number: "02", title: "Orchestrate work with confidence", text: "Coordinate people, systems and AI through processes that remain predictable, adaptable and auditable.", link: "Explore process orchestration", icon: Workflow, tags: ["BPMN", "CMMN", "Case management"] },
  { id: "governance", number: "03", title: "Put AI inside clear boundaries", text: "Let AI contribute where it creates value, while explicit rules and human accountability govern outcomes.", link: "Explore governed AI", icon: ShieldCheck, tags: ["Human oversight", "Traceability", "BYOAI"] },
];

const industries = [
  { name: "Healthcare", icon: Stethoscope, eyebrow: "Clinical & administrative operations", text: "Bring consistency and explainability to clinical pathways, care coordination and administrative decisions.", points: ["Standardise clinical pathways", "Support explainable decision-making", "Improve prior authorisation workflows"] },
  { name: "Financial services", icon: Landmark, eyebrow: "Risk, lending & insurance", text: "Make complex policies operationally clear across underwriting, claims, fraud and compliance.", points: ["Apply policy consistently", "Make decisions reviewable", "Strengthen audit readiness"] },
  { name: "Public sector", icon: Building2, eyebrow: "Services at public scale", text: "Deliver transparent, consistent services while adapting to changing rules and public needs.", points: ["Automate eligibility decisions", "Coordinate complex casework", "Keep service delivery accountable"] },
];

const stages = [
  { label: "Model", title: "Make the logic visible.", text: "Represent policies, decisions, processes and knowledge using open BPM+ standards.", icon: Layers3, detail: "DMN · BPMN · CMMN · SDMN" },
  { label: "Orchestrate", title: "Connect the work.", text: "Coordinate people, enterprise systems and AI tasks through a shared operational model.", icon: GitBranch, detail: "APIs · Services · Integrations" },
  { label: "Govern", title: "Keep control in view.", text: "Apply versioning, approvals, traceability and clear accountability to every operational change.", icon: Eye, detail: "Lineage · Audit · Oversight" },
  { label: "Optimize", title: "Improve with evidence.", text: "Use execution insight to understand performance and continuously refine outcomes.", icon: Gauge, detail: "Analytics · Monitoring · Learning" },
];

const faqs = [
  ["Is Trisotech an AI platform?", "Trisotech is positioned around decision-centric orchestration. AI can be used within governed workflows, while explicit decision logic and operational controls remain visible."],
  ["What does BPM+ mean?", "BPM+ brings together standards such as BPMN, DMN and CMMN so organisations can model processes, decisions and cases in a consistent, interoperable way."],
  ["Can Trisotech work with existing systems?", "The platform is designed to integrate with enterprise environments through APIs and connectors. The right integration approach depends on your architecture and use case."],
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function BrandMark() {
  return <a className="brand" href="#" aria-label="Trisotech home"><span className="brand-symbol"><i/><i/><i/><i/><b/></span><span className="brand-word">trisotech<span>®</span></span></a>;
}

function NetworkArtwork() {
  return <div className="network-art" aria-label="Illustration of connected decisions and workflows">
    <div className="art-topline"><span className="live-dot"/> LIVE SYSTEM MAP <span className="art-code">MODEL / 04</span></div>
    <svg className="art-lines" viewBox="0 0 640 470" fill="none" aria-hidden="true">
      <path d="M118 135 C205 135 205 220 290 220 S390 108 490 108" />
      <path d="M118 135 C200 135 205 340 300 340 S400 270 490 270" />
      <path d="M290 220 C370 220 380 108 490 108" />
      <path d="M290 220 C360 220 385 270 490 270" />
      <path d="M300 340 C390 340 400 390 500 390" />
      <path d="M490 108 C545 108 548 190 548 220" />
      <path d="M490 270 C548 270 548 220 548 220" />
      <path d="M548 220 L585 220" />
      <circle cx="204" cy="135" r="4"/><circle cx="382" cy="220" r="4"/><circle cx="397" cy="340" r="4"/>
    </svg>
    <div className="node node-policy"><span className="node-icon"><Compass size={17}/></span><div><small>DECISION MODEL</small><strong>Eligibility rules</strong><em>DMN · v2.4</em></div><span className="node-status">●</span></div>
    <div className="node node-process"><span className="node-icon teal"><Workflow size={17}/></span><div><small>WORKFLOW</small><strong>Review & approval</strong><em>BPMN · active</em></div><span className="node-status">●</span></div>
    <div className="node node-case"><span className="node-icon orange"><Layers3 size={17}/></span><div><small>CASE</small><strong>Exception handling</strong><em>CMMN · adaptive</em></div></div>
    <div className="node node-ai"><span className="node-icon dark"><Sparkles size={17}/></span><div><small>GOVERNED AI</small><strong>Document extraction</strong><em>Human verified</em></div></div>
    <div className="node node-outcome"><span className="outcome-check"><Check size={17}/></span><div><small>OUTCOME</small><strong>Decision recorded</strong><em>Traceable · auditable</em></div></div>
    <div className="art-caption"><span>01—05</span><span>CONNECTED OPERATIONAL LOGIC</span><span className="art-signal">SIGNAL ACTIVE <i/></span></div>
    <div className="art-stamp"><span>TRISOTECH</span><strong>Clarity<br/>by design.</strong></div>
  </div>;
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const ActiveStageIcon = stages[activeStage].icon;
  const ActiveIndustryIcon = industries[activeIndustry].icon;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false); setMenuOpen(false);
  };

  return <main>
    <div className="announcement"><span className="announcement-mark">T</span><span>Decision-centric orchestration, built on open standards.</span><a href="https://www.trisotech.com/solutions/">Explore the approach <ArrowUpRight size={13}/></a></div>
    <header className="site-header">
      <BrandMark/>
      <nav className="desktop-nav" aria-label="Main navigation">
        <button className={menuOpen ? "nav-link active" : "nav-link"} onClick={() => setMenuOpen(!menuOpen)}>Platform <ChevronDown size={14}/></button>
        <button className="nav-link" onClick={() => scrollTo("solutions")}>Solutions</button>
        <button className="nav-link" onClick={() => scrollTo("industries")}>Industries</button>
        <button className="nav-link" onClick={() => scrollTo("insight")}>Resources</button>
        <button className="nav-link" onClick={() => scrollTo("company")}>Company</button>
      </nav>
      <div className="header-actions"><a className="text-link" href="https://www.trisotech.com/company/">Talk to an expert <ArrowUpRight size={14}/></a><a className="button button-dark button-small" href="https://www.trisotech.com/contact/">Request a demo <ArrowUpRight size={14}/></a></div>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      <AnimatePresence>{menuOpen && <motion.div className="mega-menu" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} transition={{duration:.18}}>
        <div className="mega-intro"><span className="eyebrow">THE TRISOTECH PLATFORM</span><h3>Make the complex<br/>work together.</h3><p>One connected approach to decisions, workflows and governed AI.</p><button className="arrow-link" onClick={() => scrollTo("platform")}>Explore the platform <ArrowUpRight size={15}/></button></div>
        {paths.map(p=><button className="mega-item" key={p.id} onClick={() => scrollTo("solutions")}><span>{p.number}</span><strong>{p.title}</strong><small>{p.tags.join(" · ")}</small><ArrowUpRight size={15}/></button>)}
      </motion.div>}</AnimatePresence>
      <AnimatePresence>{mobileOpen && <motion.nav className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><button onClick={() => scrollTo("platform")}>Platform</button><button onClick={() => scrollTo("solutions")}>Solutions</button><button onClick={() => scrollTo("industries")}>Industries</button><button onClick={() => scrollTo("insight")}>Resources</button><button onClick={() => scrollTo("company")}>Company</button><a href="https://www.trisotech.com/contact/">Request a demo <ArrowUpRight size={14}/></a></motion.nav>}</AnimatePresence>
    </header>

    <motion.section className="hero" initial="hidden" animate="show" variants={{hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.12,delayChildren:.12}}}}>
      <motion.div className="hero-ambient" aria-hidden="true" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:1.1,ease:"easeOut"}}/>
      <motion.div className="hero-copy" variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1]}}}}>
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line"/> DECISION-CENTRIC ORCHESTRATION FOR THE ENTERPRISE</div>
        <h1>Bring decisions, workflows<br/>and AI <em>into alignment.</em></h1>
        <p className="hero-lede">Make operational logic visible. Coordinate work across people and systems. Apply AI within clear boundaries. One connected approach for organisations where consistency, traceability and control matter.</p>
        <div className="hero-ctas"><a className="button button-dark" href="https://www.trisotech.com/contact/">Explore the platform <ArrowUpRight size={16}/></a><button className="button button-quiet" onClick={() => scrollTo("platform")}><span className="play-icon"><Play size={11} fill="currentColor"/></span> Explore the platform</button></div>
        <div className="hero-proof"><span className="proof-label">THE OPERATING MODEL</span><div className="proof-capabilities"><span>Decision logic</span><i/><span>Process orchestration</span><i/><span>Governed AI</span></div></div>
      </motion.div>
      <div className="hero-visual"><NetworkArtwork/><div className="hero-side-note">A CONNECTED MODEL<br/>FOR COMPLEX OPERATIONS <ArrowDownRight size={15}/></div></div>
      <div className="hero-index"><span>01 / 04</span><span>DECISIONS · PROCESSES · GOVERNANCE</span><span>SCROLL TO EXPLORE ↓</span></div>
    </motion.section>

    <section className="trust-strip" aria-label="Open standards"><span className="trust-label">GROUNDED IN OPEN STANDARDS</span><div className="standard-list"><span><b>BPMN</b><small>Process</small></span><span><b>DMN</b><small>Decisions</small></span><span><b>CMMN</b><small>Cases</small></span><span><b>SDMN</b><small>Shared meaning</small></span><span><b>FHIR</b><small>Healthcare data</small></span></div><a href="https://www.trisotech.com/solutions/">Explore the standards <ArrowUpRight size={14}/></a></section>

    <section className="intro-section section-pad" id="solutions">
      <div className="section-kicker"><span>01</span><i/> THE CHALLENGE</div>
      <div className="intro-grid"><h2>When the rules matter,<br/><em>the logic must be visible.</em></h2><div className="intro-copy"><p>In regulated environments, hidden logic creates real risk. Policies change. Work crosses teams and systems. AI introduces new possibilities—and new questions of accountability.</p><p>Trisotech brings the pieces together, so the way work gets done is as clear, consistent and governable as the outcomes it produces.</p><a className="arrow-link" href="https://www.trisotech.com/solutions/">Discover decision-centric orchestration <ArrowUpRight size={15}/></a></div></div>
      <div className="principle-grid">{paths.map((p,i)=>{ const Icon = p.icon; return <motion.article className="principle-card" key={p.id} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.08}}><div className="card-top"><span>{p.number} / 03</span><Icon size={22} strokeWidth={1.5}/></div><h3>{p.title}</h3><p>{p.text}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><button className="card-arrow" onClick={() => scrollTo("platform")} aria-label={p.link}><ArrowUpRight size={19}/></button></motion.article>; })}</div>
    </section>

    <section className="platform-section" id="platform">
      <div className="section-pad">
        <div className="section-kicker light"><span>02</span><i/> THE PLATFORM</div>
        <div className="platform-heading"><h2>One model.<br/><em>Four connected moves.</em></h2><p>From the first model to continuous improvement, every stage informs the next. The result: operational logic that can be understood, executed, governed and improved.</p></div>
        <div className="stage-tabs" role="tablist" aria-label="Platform stages">{stages.map((s,i)=><button key={s.label} role="tab" aria-selected={activeStage===i} className={activeStage===i?"stage-tab selected":"stage-tab"} onClick={() => setActiveStage(i)}><span>0{i+1}</span>{s.label}<ArrowUpRight size={14}/></button>)}</div>
        <div className="stage-content" role="tabpanel"><div className="stage-copy"><span className="stage-number">0{activeStage+1} <i/> 04</span><h3>{stages[activeStage].title}</h3><p>{stages[activeStage].text}</p><span className="stage-detail">{stages[activeStage].detail}</span></div><div className="stage-visual"><div className="stage-visual-scan"/> <div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/><div className="stage-core"><ActiveStageIcon size={34} strokeWidth={1.2}/></div><span className="orbit-label orbit-a">EXPLICIT LOGIC</span><span className="orbit-label orbit-b">SHARED CONTEXT</span><span className="orbit-label orbit-c">VISIBLE OUTCOMES</span><span className="orbit-label orbit-d">CONTINUOUS LEARNING</span></div></div>
        <div className="platform-foot"><span>BUILT ON BPM+ OPEN STANDARDS</span><span>MODEL → ORCHESTRATE → GOVERN → OPTIMIZE</span><a href="https://www.trisotech.com/product/">See the Digital Enterprise Suite <ArrowUpRight size={14}/></a></div>
      </div>
    </section>

    <section className="industry-section section-pad" id="industries">
      <div className="section-kicker"><span>03</span><i/> WHERE IT MATTERS</div>
      <div className="industry-heading"><h2>Designed for work<br/>that <em>cannot go wrong.</em></h2><p>High-volume, high-accountability environments need more than automation. They need confidence in every operational decision.</p></div>
      <div className="industry-explorer"><div className="industry-list" role="tablist" aria-label="Industries">{industries.map((ind,i)=><button key={ind.name} className={activeIndustry===i?"industry-tab active":"industry-tab"} role="tab" aria-selected={activeIndustry===i} onClick={() => setActiveIndustry(i)}><span>0{i+1}</span><strong>{ind.name}</strong><ArrowUpRight size={17}/></button>)}</div><AnimatePresence mode="wait"><motion.div className="industry-detail" key={activeIndustry} initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-18}} transition={{duration:.25}}><div className="industry-art"><div className="industry-art-grid"/><div className="industry-icon"><ActiveIndustryIcon size={38} strokeWidth={1.1}/></div><span className="industry-art-caption">TRISOTECH / INDUSTRY {String(activeIndustry+1).padStart(2,"0")}</span><span className="industry-art-word">{activeIndustry===0?"CARE":activeIndustry===1?"TRUST":"CIVIC"}</span></div><div className="industry-text"><span className="eyebrow">{industries[activeIndustry].eyebrow}</span><h3>{industries[activeIndustry].name}</h3><p>{industries[activeIndustry].text}</p><ul>{industries[activeIndustry].points.map(point=><li key={point}><Check size={15}/>{point}</li>)}</ul><a className="arrow-link" href="https://www.trisotech.com/solutions/">Explore {industries[activeIndustry].name.toLowerCase()} solutions <ArrowUpRight size={15}/></a></div></motion.div></AnimatePresence></div>
    </section>

    <section className="insight-section" id="insight"><div className="insight-inner section-pad"><div className="section-kicker light"><span>04</span><i/> THE DIFFERENCE</div><div className="insight-grid"><div><span className="eyebrow">NOT ANOTHER BLACK BOX</span><h2>Automation you can<br/><em>explain, trust and evolve.</em></h2><p>Trisotech treats decisions as first-class operational assets—not hidden instructions buried inside an application. That means your teams can see the logic, understand the impact of change and keep accountability where it belongs.</p><a className="button button-light" href="https://www.trisotech.com/company/">Why Trisotech <ArrowUpRight size={15}/></a></div><div className="difference-list"><div><span>01</span><div><strong>Clarity over complexity</strong><p>Make rules and decision paths visible to the people responsible for them.</p></div></div><div><span>02</span><div><strong>Consistency without rigidity</strong><p>Adapt to changing cases while keeping the boundaries of execution clear.</p></div></div><div><span>03</span><div><strong>AI with accountability</strong><p>Use AI as a capable participant—not an ungoverned decision-maker.</p></div></div><div><span>04</span><div><strong>Evidence over assumption</strong><p>Understand what happened, why it happened and where to improve.</p></div></div></div></div></div></section>

    <section className="faq-section section-pad" id="company"><div className="section-kicker"><span>05</span><i/> GOOD QUESTIONS</div><div className="faq-grid"><div><h2>Clarity starts<br/>with <em>good questions.</em></h2><p>Get a better understanding of how decision-centric orchestration fits your organisation.</p><a className="arrow-link" href="https://www.trisotech.com/contact/">Talk with our team <ArrowUpRight size={15}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={openFaq===i?"faq-item open":"faq-item"} key={q}><button onClick={() => setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span>{openFaq===i?<Minus size={18}/>:<Plus size={18}/>}</button><AnimatePresence>{openFaq===i&&<motion.p initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{a}</motion.p>}</AnimatePresence></div>)}</div></div></section>

    <section className="closing-cta"><div className="closing-mark"><span className="brand-symbol large"><i/><i/><i/><i/><b/></span></div><div><span className="eyebrow">MAKE THE NEXT MOVE</span><h2>If your business runs on rules,<br/><em>make them work together.</em></h2></div><a className="button button-light" href="https://www.trisotech.com/contact/">Start a conversation <ArrowUpRight size={16}/></a><div className="cta-decoration">T.</div></section>

    <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><BrandMark/><p>Make complexity governable.<br/>Explicit decisions. Predictable workflows.<br/>Governed AI.</p><a href="https://www.trisotech.com/">trisotech.com <ArrowUpRight size={13}/></a></div><div className="footer-col"><span>EXPLORE</span><a href="https://www.trisotech.com/product/">Platform</a><a href="https://www.trisotech.com/solutions/">Solutions</a><a href="https://www.trisotech.com/technology/">Technology</a></div><div className="footer-col"><span>INDUSTRIES</span><a href="https://www.trisotech.com/solutions/">Healthcare</a><a href="https://www.trisotech.com/solutions/">Financial services</a><a href="https://www.trisotech.com/solutions/">Public sector</a></div><div className="footer-col"><span>COMPANY</span><a href="https://www.trisotech.com/company/">About Trisotech</a><a href="https://www.trisotech.com/contact/">Contact</a><a href="https://www.trisotech.com/">Resources</a></div><div className="footer-contact"><span>HAVE A COMPLEX CHALLENGE?</span><a href="https://www.trisotech.com/contact/">Let&apos;s talk <ArrowUpRight size={15}/></a></div></div><div className="footer-bottom"><span>© 2026 Trisotech. All rights reserved.</span><span>CONCEPT REDESIGN · INDEPENDENT DEMONSTRATION</span><div><a href="https://www.trisotech.com/privacy-policy/">Privacy</a><a href="https://www.trisotech.com/terms-of-service/">Terms</a></div></div></footer>
  </main>;
}
