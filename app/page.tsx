import { projects } from "./projects/data";

const featured = [
  {
    id:"orbit", number:"01", label:"UNIVERSITY CAPSTONE · TEAM OF FOUR", title:"ORBIT Attack Surface Management",
    intro:"A web application prototype designed to help organisations identify internet-facing assets and turn technical exposure data into an executive report and action plan.",
    meta:[["MY ROLE","Scrum coordination & UX"],["STACK","React, Vite, Tailwind, Node/Express"],["DELIVERABLE","Working prototype & documentation"],["STATUS","Completed; not publicly deployed"]],
    bullets:[
      "Coordinated sprint planning and tracked work across frontend, backend and testing responsibilities.",
      "Designed the user flow for login, dashboard, assets, alerts and report views.",
      "Helped translate asset and risk information into an executive-facing report and recommended action plan.",
      "Contributed across five sprints, plus user, maintenance and final project documentation."
    ],
    note:"The prototype used representative data while crt.sh integration and deployment remained planned work. I describe it as a prototype—not a production security platform."
  },
  {
    id:"vulnerability", number:"02", label:"CONTROLLED SECURITY LAB", title:"Vulnerability Assessment",
    intro:"An isolated VirtualBox lab used to practise the complete assessment workflow against Metasploitable 2 without touching unauthorised systems.",
    meta:[["ENVIRONMENT","Kali Linux + Metasploitable 2"],["TOOLS","Nessus, Nmap, VirtualBox"],["METHOD","Discovery → scan → validate → prioritise"],["OUTPUT","Structured assessment report"]],
    bullets:[
      "Discovered the target and enumerated exposed ports and services with Nmap.",
      "Ran a Nessus assessment and reviewed high-severity findings, including CVSS 9+ lab results.",
      "Prioritised findings by severity and likely impact rather than copying scanner output directly.",
      "Recommended patching, configuration changes and service reduction with reference to NIST and ISO 27001 practices."
    ],
    note:"All activity took place inside an intentionally vulnerable, privately controlled lab environment."
  },
  {
    id:"soc", number:"03", label:"BLUE TEAM LAB", title:"SOC Monitoring with Splunk",
    intro:"A learning environment for turning raw authentication and system events into searches, dashboards and a repeatable first-pass triage process.",
    meta:[["FOCUS","Log analysis & triage"],["TOOL","Splunk"],["SCENARIO","Failed logins & suspicious activity"],["OUTPUT","Searches, dashboards & incident notes"]],
    bullets:[
      "Ingested and reviewed logs with attention to failed authentication activity and unusual event patterns.",
      "Created searches and dashboard views to make repeated security events easier to identify.",
      "Practised separating a raw event, a detection signal and an incident requiring escalation.",
      "Recorded the evidence reviewed, initial assessment and recommended next investigation steps."
    ],
    note:"The next rebuild will preserve the queries, screenshots and a sample incident-triage record in GitHub."
  },
  {
    id:"pentest", number:"04", label:"CONTROLLED SECURITY LAB", title:"Penetration Testing Workflow",
    intro:"A lab exercise focused on understanding how reconnaissance and exploitation connect—and how the same path should inform defensive remediation.",
    meta:[["ENVIRONMENT","Kali Linux + vulnerable VM"],["TOOLS","Nmap, Metasploit"],["METHOD","Recon → enumerate → exploit → review"],["OUTPUT","Attack path & mitigation notes"]],
    bullets:[
      "Performed host discovery, port scanning, service enumeration and version identification.",
      "Selected and executed relevant Metasploit modules against a deliberately vulnerable target.",
      "Reviewed the access achieved and practised basic post-exploitation checks inside the lab.",
      "Documented the attack path and paired each step with practical mitigation recommendations."
    ],
    note:"The purpose was to understand attacker behaviour for defensive work—not to test public or third-party systems."
  }
];
const additional = [
  ["VulnScan Pro","PYTHON · NMAP","A Python tool concept for automating service discovery, mapping findings to practical risk levels and producing a structured scan summary.","Python, Nmap, automation, reporting"],
  ["Cybersecurity Risk Assessment","GRC · ISO 27001","A simulated business-network review that identified risks, considered business impact and proposed controls in a structured audit-style report.","Risk analysis, controls, ISO 27001"],
  ["Fitora","PRODUCT DEVELOPMENT","An AI-based clothing and footwear sizing product where I contributed React/Tailwind interface work, Agile planning and UX improvement.","React, Tailwind CSS, Agile, UX"],
];
const skills = [
  ["Vulnerability management","Nessus, Nmap, CVSS prioritisation, validation and remediation writing","Vulnerability Assessment"],
  ["Security operations","Splunk, log review, detection thinking and first-pass incident triage","SOC Monitoring"],
  ["Security testing","Kali Linux, Metasploit, Burp Suite and controlled exploitation workflows","Penetration Testing"],
  ["Network analysis","Wireshark, TCP/IP, DNS, HTTP/S, ports and service enumeration","Security Labs"],
  ["Systems & development","Windows, Linux, VirtualBox, Python, Bash, React and Tailwind CSS","VulnScan Pro · ORBIT"],
  ["Governance & delivery","ISO 27001 and NIST foundations, technical reporting, Agile and stakeholder communication","Risk Assessment · ORBIT"],
];
export default function Home(){
  return <main>
    <header className="site-header"><nav className="container nav" aria-label="Primary navigation">
      <a className="logo" href="#top"><span>SS</span>Surbhi Shekhawat</a>
      <div className="nav-links"><a href="#work">Case studies</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div>
      <a className="nav-button" href="/Surbhi-Shekhawat-Resume.pdf" target="_blank">Resume <span>↗</span></a>
    </nav></header>

    <section id="top" className="hero container">
      <div className="hero-copy"><p className="overline">CYBERSECURITY GRADUATE · MELBOURNE</p>
        <h1>I investigate security problems and turn the evidence into <em>clear next steps.</em></h1>
        <p className="intro">I’m Surbhi Shekhawat. I completed my Bachelor of Cybersecurity at La Trobe University in June 2026 and I’m building towards my first SOC, cybersecurity analyst or IT support opportunity.</p>
        <div className="focus-line"><span>Current focus</span> Vulnerability assessment · SOC monitoring · Security reporting</div>
        <div className="actions"><a className="button primary" href="#work">Read my case studies</a><a className="button secondary" href="/Surbhi-Shekhawat-Resume.pdf" target="_blank">Download resume ↓</a></div>
      </div>
      <aside className="profile-card"><div className="photo-placeholder"><span>SS</span></div><div><p className="profile-label">THE SHORT VERSION</p><h2>Technical curiosity. Calm communication.</h2><p>I enjoy understanding how an issue happened, what the evidence supports and how to explain the fix without unnecessary complexity.</p></div><div className="availability"><span className="status-dot"/> Open to Melbourne opportunities</div></aside>
    </section>

    <section className="statement"><div className="container statement-grid"><p>WHAT I CAN SHOW YOU</p><h2>Not just a list of tools. Four security workflows I can explain from setup to reporting.</h2><div className="statement-links"><a href="#orbit">Capstone</a><a href="#vulnerability">Vulnerability assessment</a><a href="#soc">SOC monitoring</a><a href="#pentest">Penetration testing</a></div></div></section>

    <section id="work" className="section case-studies"><div className="container">
      <div className="section-head"><div><p className="section-number">01 / FEATURED WORK</p><h2>Security case studies</h2></div><p>Academic work and authorised lab exercises. Each case study separates what I personally did from what the wider project aimed to achieve.</p></div>
      <div className="case-list">{featured.map((p,index)=><article className="case" id={p.id} key={p.id}>
        <div className="case-index"><span>{p.number}</span><p>{p.label}</p></div>
        <div className="case-content"><h3>{p.title}</h3><p className="case-intro">{p.intro}</p>
          <div className="case-meta">{p.meta.map(m=><div key={m[0]}><span>{m[0]}</span><strong>{m[1]}</strong></div>)}</div>
          <h4>What I did</h4><ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul>
          <div className="honesty-note"><strong>Scope note</strong><p>{p.note}</p></div>
          <a className="case-link" href={`/projects/${projects[index].slug}`}>Read full case study <span>→</span></a>
        </div>
      </article>)}</div>
    </div></section>

    <section className="section additional"><div className="container"><div className="section-head"><div><p className="section-number">02 / ADDITIONAL WORK</p><h2>More than one lane</h2></div><p>Supporting projects across automation, governance and product development.</p></div>
      <div className="additional-grid">{additional.map((p,i)=><article key={p[0]}><span>0{i+5} · {p[1]}</span><h3>{p[0]}</h3><p>{p[2]}</p><small>{p[3]}</small></article>)}</div>
    </div></section>

    <section id="skills" className="section container skills-layout"><div className="skills-intro"><p className="section-number">03 / CAPABILITIES</p><h2>Skills connected to evidence</h2><p className="muted">I don’t use percentage bars. Every capability here points back to work I have completed or am actively documenting.</p></div>
      <div className="skill-list">{skills.map((s,i)=><div className="skill-row" key={s[0]}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{s[0]}</h3><p>{s[1]}</p><small>Demonstrated in: {s[2]}</small></div></div>)}</div>
    </section>

    <section id="experience" className="section experience"><div className="container"><div className="section-head"><div><p className="section-number">04 / EXPERIENCE</p><h2>Work habits built under pressure</h2></div><p>My hospitality roles are not cybersecurity experience. They are evidence of how I work with people, procedures and pressure.</p></div>
      <div className="experience-row"><div><span>2023 — PRESENT</span><h3>Hospitality Operations</h3><p>Delaware North · MCG & Marvel Stadium<br/>Additional event work across Melbourne venues</p></div><div className="transfer-grid"><div><strong>Stay composed</strong><p>Prioritise tasks and maintain service standards during high-volume events.</p></div><div><strong>Communicate clearly</strong><p>Coordinate with chefs, supervisors, team members and customers from different backgrounds.</p></div><div><strong>Follow process</strong><p>Work safely within operational procedures and escalate issues when needed.</p></div><div><strong>Own the outcome</strong><p>Adapt quickly when plans change instead of waiting for someone else to solve the problem.</p></div></div></div>
    </div></section>

    <section className="education"><div className="container education-grid"><div><p className="section-number">05 / EDUCATION</p><h2>Bachelor of Cybersecurity</h2><p className="edu-copy">Coursework covered network security, data security, cyber law and policy, human factors, risk, system analysis and cybersecurity practice.</p></div><div><h3>La Trobe University</h3><p>Melbourne, Australia</p><strong>Completed June 2026</strong></div></div></section>

    <section className="documentation"><div className="container doc-grid"><div><p className="section-number">WHAT COMES NEXT</p><h2>Turning each project into verifiable GitHub evidence.</h2></div><div><p>I’m rebuilding the labs one at a time so each repository contains setup instructions, screenshots, commands or queries, sanitised findings, remediation and lessons learned.</p><ol><li><span>01</span> Vulnerability Assessment</li><li><span>02</span> SOC Monitoring with Splunk</li><li><span>03</span> Penetration Testing</li><li><span>04</span> VulnScan Pro</li></ol><p className="doc-note">Until a repository is published, this portfolio does not link to an empty or unsupported project.</p></div></div></section>

    <section id="contact" className="contact"><div className="container contact-inner"><div><p className="section-number">LET’S CONNECT</p><h2>Looking for a graduate who is honest about what she knows—and serious about learning more?</h2><p>I’m open to graduate and entry-level cybersecurity, SOC and IT support opportunities in Melbourne.</p></div><div className="contact-actions"><a className="button white" href="mailto:shekhawat.surbhi03@gmail.com">Email me</a><a className="contact-link" href="https://github.com/shekhawatsurbhi03-bit" target="_blank" rel="noreferrer">GitHub ↗</a><a className="contact-link" href="https://www.linkedin.com/in/surbhi-shekhawat-51415b268/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></section>
    <footer className="container footer"><span>© 2026 Surbhi Shekhawat</span><span>Cybersecurity portfolio · Melbourne</span></footer>
  </main>
}
