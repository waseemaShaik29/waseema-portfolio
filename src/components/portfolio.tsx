'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Code2, Download, Linkedin, Mail, Menu, Moon, Sun, X, Layers3, Gauge, ShieldCheck, Workflow } from 'lucide-react';

const skills = [
  { title: 'Languages & foundations', items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL' },
  { title: 'Frontend development', items: 'React.js, React Hooks, Redux Toolkit, Material UI (MUI), Tailwind CSS, Responsive Web Design' },
  { title: 'Architecture & state', items: 'Micro-Frontend Architecture, Component-Based Architecture, Nx Monorepo, Redux, Reusable Component Design' },
  { title: 'API integration', items: 'REST APIs, GraphQL, Apollo Client, JSON, API Authentication' },
  { title: 'Performance & accessibility', items: 'Code Splitting, Lazy Loading, Component Optimisation, Webpack, Vite, WCAG, Cross-Browser Compatibility' },
  { title: 'Development & testing', items: 'Storybook, Jest, React Testing Library, ESLint, Postman, Thunder Client, Altair, VS Code' },
  { title: 'Backend & delivery', items: 'Node.js, Express.js, MongoDB, MySQL, PostgreSQL, Git, GitHub, CI/CD, Agile/Scrum, Code Reviews' },
];

const projects = [
  {
    id: 'us', title: 'US pension platform', period: 'Jan 2025 – Dec 1, 2026', intro: 'Frontend development for an enterprise client-facing pension portal, with a focus on reusable React UI, GraphQL integration and performance.',
    context: 'Worked as part of a 10-member Agile team developing and maintaining frontend features for an enterprise application. The resume describes a client-facing portal, GraphQL API integration, secure authentication flows and performance optimisation.',
    challenge: 'Support a growing enterprise interface while keeping UI patterns reusable, API-driven experiences dependable and initial page loading efficient.',
    approach: [
      ['Reusable UI system', 'Developed and maintained 40+ reusable React.js and TypeScript components within the 10-member Agile team.'],
      ['API and authentication integration', 'Integrated GraphQL APIs and secure authentication flows. Validated queries, mutations and API responses using Altair and Thunder Client.'],
      ['Performance work', 'Improved initial page load time by 60% through React component optimisation, Webpack bundle optimisation, code splitting and lazy loading.'],
      ['Engineering collaboration', 'Participated in frontend architecture discussions and peer code reviews; contributed ESLint standards, sprint work, CI/CD releases and production troubleshooting.'],
    ],
    result: [{ value: '40+', label: 'reusable React and TypeScript components' }, { value: '60%', label: 'reduction in initial page load time' }, { value: '10', label: 'members in the Agile team' }],
    stack: ['React.js', 'TypeScript', 'GraphQL', 'Webpack', 'Altair', 'Thunder Client', 'ESLint'],
    diagramTitle: 'Frontend integration flow', diagramNote: 'Conceptual view based only on the responsibilities described in the resume; not a representation of confidential client infrastructure.'
  },
  {
    id: 'uk', title: 'UK pension website', period: 'Dec 2021 – Dec 2024', intro: 'Responsive enterprise web application development, centred on accessible React components, Storybook documentation and REST API integration.',
    context: 'Built and maintained responsive React.js web application features for enterprise users, with attention to consistent behaviour across browsers and screen sizes.',
    challenge: 'Make frontend delivery more consistent and maintainable while supporting responsive experiences and accessible reusable UI.',
    approach: [
      ['Reusable and accessible components', 'Created reusable, WCAG-compliant React components and documented component behaviour and usage through Storybook.'],
      ['Component-based development', 'Developed maintainable frontend features using React Hooks, JavaScript, TypeScript and established frontend coding standards.'],
      ['REST API validation', 'Validated REST API request and response behaviour using Thunder Client, identifying integration issues and supporting reliable API-to-UI data handling.'],
      ['Quality and delivery', 'Maintained code quality through ESLint, Git-based version control, peer reviews and CI/CD workflows; applied responsive design and secure coding practices.'],
    ],
    result: [{ value: '50%', label: 'reduction in UI development time through reusable components' }, { value: 'WCAG', label: 'accessibility-conscious component development' }, { value: 'Storybook', label: 'documented component behaviour and usage' }],
    stack: ['React.js', 'JavaScript', 'TypeScript', 'React Hooks', 'REST APIs', 'Storybook', 'WCAG', 'Thunder Client'],
    diagramTitle: 'Component and API workflow', diagramNote: 'Conceptual workflow illustrating the component reuse and REST API validation work described in the resume.'
  }
];

const awards = [
  ['Award for Outstanding Performance and Hard Work', 'July 2023'],
  ['On the Spot (Team) Award', 'March 2024'],
  ['On the Spot (Team) Award', 'May 2024'],
  ['Service & Commitment Award', 'December 2024'],
  ['Star of the Month Award', 'August 2025'],
  ['Star of the Month Award', 'December 2025'],
  ['Star of the Month Award', 'May 2026'],
];

function ArchitectureDiagram({ kind }: { kind: 'graphql' | 'rest' }) {
  const nodes = kind === 'graphql'
    ? [{ title: 'React UI', sub: 'Pages & components' }, { title: 'GraphQL layer', sub: 'Queries & mutations' }, { title: 'Enterprise APIs', sub: 'API responses' }]
    : [{ title: 'React UI', sub: 'Responsive screens' }, { title: 'REST integration', sub: 'Request & response' }, { title: 'API services', sub: 'JSON data' }];
  return <div className="architecture" aria-label={kind === 'graphql' ? 'Conceptual React to GraphQL to API integration flow' : 'Conceptual React to REST API integration flow'}>
    <div className="architecture-flow">
      {nodes.map((node, index) => <div className="architecture-node" key={node.title}>
        <span className="architecture-step">0{index + 1}</span><strong>{node.title}</strong><small>{node.sub}</small>
      </div>)}
    </div>
    <div className="architecture-foot"><span>UI state & rendering</span><span>Integration & validation</span><span>Data exchange</span></div>
  </div>;
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const visibleProjects = useMemo(() => projects.filter(p => filter === 'All' || (filter === 'GraphQL' ? p.id === 'us' : p.id === 'uk')), [filter]);
  const email = 'waseemashaik094@gmail.com';
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${email}`; } };

  return <main className={dark ? 'site dark' : 'site'}>
    <header className="nav wrap">
      <a className="brand" href="#home" aria-label="Waseema Shaik home">WS<span>.</span></a>
      <button className="menu-toggle icon-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {['About','Experience','Projects','Skills','Recognition','Contact'].map(x => <a key={x} href={`#${x === 'Recognition' ? 'awards' : x.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{x}</a>)}
        <a className="nav-resume" href="/Waseema-Shaik-Resume.pdf" download>Resume <Download size={14}/></a>
      </nav>
      <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun/> : <Moon/>}</button>
    </header>

    <section id="home" className="hero wrap">
      <div className="eyebrow"><span className="status-dot"/> FRONTEND DEVELOPER · OPEN TO OPPORTUNITIES</div>
      <h1>Building thoughtful<br/><em>digital experiences.</em></h1>
      <div className="hero-bottom">
        <p className="hero-copy">I’m Waseema Shaik — a frontend developer with 5 years of experience building scalable, accessible and high-performance enterprise web applications with React.js, TypeScript and modern frontend practices.</p>
        <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Let’s connect <ArrowDown size={15}/></a></div>
      </div>
      <div className="hero-meta"><span>5 YEARS · TCS · DEC 2021–DEC 2026</span><span>REACT.JS · TYPESCRIPT · GRAPHQL</span><span>HYDERABAD, INDIA</span></div>
    </section>

    <section id="about" className="section wrap">
      <div className="section-label">01 / ABOUT</div><div className="section-content about-grid">
        <h2>Engineering interfaces<br/><em>with intention.</em></h2>
        <div><p className="lead">I’m a frontend developer with 5 years of experience building scalable, responsive and maintainable enterprise web applications.</p><p>My experience includes reusable UI component development, REST and GraphQL integrations, secure authentication flows, frontend performance optimisation and accessibility-conscious development. I’ve worked with developers, QA and cross-functional stakeholders in Agile delivery, and contributed to architecture discussions, code reviews, testing and production troubleshooting.</p><p>I care about clear component boundaries, maintainable code and interfaces that behave consistently across devices and browsers.</p><a className="inline-link" href="https://linkedin.com/in/waseemashaik29" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a></div>
      </div>
    </section>

    <section id="experience" className="section wrap">
      <div className="section-label">02 / EXPERIENCE</div><div className="section-content">
        <div className="experience-head"><div><h2>Where I’ve <em>worked.</em></h2><p className="muted">Five years of frontend engineering at Tata Consultancy Services.</p></div><span className="pill">DEC 2021 — DEC 1, 2026</span></div>
        <article className="job"><div className="job-date">DEC 2023 — DEC 1, 2026</div><div><h3>Senior Frontend Developer</h3><p className="company">Tata Consultancy Services (TCS)</p><p>Developed and maintained reusable React.js and TypeScript components, integrated GraphQL APIs and secure authentication flows, and improved initial page load time by 60%. Contributed to architecture discussions, peer reviews, code quality standards, Agile delivery and production troubleshooting.</p></div></article>
        <article className="job"><div className="job-date">DEC 2021 — DEC 2023</div><div><h3>Frontend Developer</h3><p className="company">Tata Consultancy Services (TCS)</p><p>Built responsive React interfaces and reusable WCAG-compliant components, documented component usage through Storybook, validated REST API behaviour and contributed to frontend code quality and CI/CD workflows.</p></div></article>
      </div>
    </section>

    <section id="projects" className="section wrap">
      <div className="section-label">03 / SELECTED WORK</div><div className="section-content"><div className="experience-head"><div><h2>Selected <em>case studies.</em></h2><p className="muted">Anonymised enterprise work, expanded with implementation details.</p></div><div className="filters" role="group" aria-label="Filter projects">{['All','GraphQL','REST'].map(x => <button key={x} className={filter === x ? 'filter active' : 'filter'} aria-pressed={filter === x} onClick={() => setFilter(x)}>{x}</button>)}</div></div>
        <div className="project-list">{visibleProjects.map((p, i) => <article className="project" key={p.id}><div className="project-index">0{i+1}</div><div className="project-main">
          <div className="project-top"><span className="eyebrow">ENTERPRISE FRONTEND · {p.id === 'us' ? 'GRAPHQL' : 'REST API'}</span><span className="muted small">{p.period}</span></div>
          <h3>{p.title}</h3><p className="project-intro">{p.intro}</p>
          <div className="case-block"><h4>PROJECT CONTEXT</h4><p>{p.context}</p></div>
          <div className="case-block"><h4>THE CHALLENGE</h4><p>{p.challenge}</p></div>
          <div className="case-block"><h4>MY APPROACH & CONTRIBUTIONS</h4><div className="approach-grid">{p.approach.map(([heading, body]) => <div className="approach-item" key={heading}><strong>{heading}</strong><p>{body}</p></div>)}</div></div>
          <div className="case-block"><h4>CONCEPTUAL TECHNICAL FLOW</h4><p className="diagram-caption">{p.diagramTitle}</p><ArchitectureDiagram kind={p.id === 'us' ? 'graphql' : 'rest'}/><p className="diagram-note">{p.diagramNote}</p></div>
          <div className="case-block"><h4>OUTCOMES & EVIDENCE</h4><div className="outcome-grid">{p.result.map(r => <div className="outcome" key={r.label}><strong>{r.value}</strong><span>{r.label}</span></div>)}</div></div>
          <div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
        </div></article>)}</div>
      </div>
    </section>

    <section id="skills" className="section wrap"><div className="section-label">04 / TOOLKIT</div><div className="section-content"><h2>Tools of the <em>trade.</em></h2><div className="skills-grid">{skills.map((s, i) => <div className="skill" key={s.title}>{i === 2 ? <Layers3 size={18}/> : i === 4 ? <Gauge size={18}/> : i === 3 ? <Workflow size={18}/> : i === 5 ? <ShieldCheck size={18}/> : <Code2 size={18}/>}<h3>{s.title}</h3><p>{s.items}</p></div>)}</div></div></section>

    <section id="awards" className="section wrap"><div className="section-label">05 / RECOGNITION</div><div className="section-content"><h2>Work that’s been <em>recognised.</em></h2><div className="awards-list">{awards.map(([a,d],i) => <div className="award" key={`${a}-${d}`}><span className="award-no">0{i+1}</span><strong>{a}</strong><span className="muted">{d}</span></div>)}</div></div></section>

    <section className="section wrap education-extra"><div className="section-label">06 / EDUCATION</div><div className="section-content"><h2>Academic <em>foundation.</em></h2><div className="education-card"><div><strong>B.Tech, Electrical and Electronics Engineering</strong><span>G. Narayanamma Institute of Technology and Sciences · 2017–2021</span></div><b>7.88 CGPA</b></div></div></section>

    <section id="contact" className="contact wrap"><div className="section-label">07 / CONTACT</div><div className="contact-main"><p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let’s make something<br/><em>meaningful.</em></h2><p className="contact-copy">I’m open to frontend engineering opportunities and conversations about building better web experiences.</p><div className="contact-actions"><a className="button primary" href={`mailto:${email}`}>Email me <ArrowUpRight size={17}/></a><button className="button secondary" onClick={copyEmail}>{copied ? <Check size={16}/> : <Mail size={16}/>} {copied ? 'Copied' : email}</button></div><div className="socials"><a href="https://linkedin.com/in/waseemashaik29" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a></div></div></section>
    <footer className="footer wrap"><a className="brand" href="#home">WS<span>.</span></a><span>Designed & built with care · © {new Date().getFullYear()} Waseema Shaik</span><a href="#home">Back to top ↑</a></footer>
  </main>;
}
