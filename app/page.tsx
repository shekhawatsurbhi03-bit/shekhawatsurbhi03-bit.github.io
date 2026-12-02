import { projects } from "./projects/data";

const featured = [
  {
    id:"orbit", number:"01", label:"2026 UNIVERSITY CAPSTONE · TEAM OF FOUR", title:"ORBIT Attack Surface Management",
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
    id:"vulnerability", number:"02", label:"2025 UNIVERSITY COURSEWORK", title:"Vulnerability Assessment",
    intro:"An isolated VirtualBox lab used to practise the complete assessment workflow against Metasploitable 2 without touching unauthorised systems.",
    meta:[["ENVIRONMENT","Kali Linux + Metasploitable 2"],["TOOLS","Nessus, Nmap, VirtualBox"],["METHOD","Discovery → scan → validate → prioritise"],["OUTPUT","Structured assessment report"]],
    bullets:[
      "Discovered the target and enumerated exposed ports and services with Nmap.",
      "Reviewed Nessus findings and prioritised risk using CVSS.",
      "Prioritised findings by severity and likely impact rather than copying scanner output directly.",
      "Recommended patching, configuration changes and service reduction with reference to NIST and ISO 27001 practices."
    ],
    note:"University coursework completed in 2025; original reports are unavailable. Public repository documents the scope and planned evidence, not a verified rebuild."
  },
  {
    id:"soc", number:"03", label:"DEFENSIVE CASE STUDY · NOVEMBER 2026", title:"SOC Authentication Triage",
    intro:"A reproducible offline authentication investigation using 18 synthetic events, Python analysis and documented triage decisions.",
    meta:[["FOCUS","Authentication triage"],["TOOL","Python · offline CSV"],["EVIDENCE","18 synthetic events; verified output"],["STATUS","Published · guided practice"]],
    bullets:[
      "The analysis found nine successes and nine failures across four fictional accounts.",
      "Six failures across three accounts from a shared example source warranted further investigation.",
      "A later successful sign-in raised a follow-up question; the data alone does not prove compromise.",
      "Compared an ordinary single-account password mistake and documented limitations and escalation rationale."
    ],
    note:"Separate from university Splunk coursework completed by June 2026. This guided exercise was prepared for review on 28 November and rechecked on 2 December. It was run in Python, not Splunk; no live incident or remediation is claimed."
  },
  {
    id:"pentest", number:"04", label:"ACADEMIC LEARNING · BY JUNE 2026", title:"Penetration Testing Coursework",
    intro:"A lab exercise focused on understanding how reconnaissance and exploitation connect—and how the same path should inform defensive remediation.",
    meta:[["ENVIRONMENT","Kali Linux + vulnerable VM"],["TOOLS","Nmap, Metasploit"],["METHOD","Recon → enumerate → exploit → review"],["OUTPUT","Attack path & mitigation notes"]],
    bullets:[
      "Performed host discovery, port scanning, service enumeration and version identification.",
      "Selected and executed relevant Metasploit modules against a deliberately vulnerable target.",
      "Reviewed the access achieved and practised basic post-exploitation checks inside the lab.",
      "Documented the attack path and paired each step with practical mitigation recommendations."
    ],
    note:"Historical academic exercise; original reports are unavailable and the public evidence rebuild has not been completed."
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

    <section className="statement"><div className="container statement-grid"><p>WHAT I CAN SHOW YOU</p><h2>Academic projects and a reproducible defensive investigation with published evidence.</h2><div className="statement-links"><a href="#orbit">Capstone</a><a href="#vulnerability">Vulnerability assessment</a><a href="#soc">SOC monitoring</a><a href="#pentest">Penetration testing</a></div></div></section>

    <section id="work" className="section case-studies"><div className="container">
      <div className="section-head"><div><p className="section-number">01 / FEATURED WORK</p><h2>Security case studies</h2></div><p>Academic projects and guided independent practice. Scope, evidence and limitations are identified for each project.</p></div>
      <div className="case-list">{featured.map((p,index)=><article className="case" id={p.id} key={p.id}>
        <div className="case-index"><span>{p.number}</span><p>{p.label}</p></div>
        <div className="case-content"><h3>{p.title}</h3><p className="case-intro">{p.intro}</p>
          <div className="case-meta">{p.meta.map(m=><div key={m[0]}><span>{m[0]}</span><strong>{m[1]}</strong></div>)}</div>
          <h4>{p.id === "soc" ? "What the evidence shows" : "Academic contribution"}</h4><ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul>
          <div className="honesty-note"><strong>Scope note</strong><p>{p.note}</p></div>
          <a className="case-link" href={`/projects/${projects[index].slug}`}>Read full case study <span>→</span></a> <a className="case-link" href={`https://github.com/shekhawatsurbhi03-bit/${projects[index].slug}`} target="_blank" rel="noreferrer">GitHub repository ↗</a>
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
      <div className="experience-row"><div><span>2023 — PRESENT</span><h3>Suites Runner / Kitchen Attendant</h3><p>Previously Retail Attendant<br/>Delaware North · MCG & Marvel Stadium<br/>Additional event work across Melbourne venues</p></div><div className="transfer-grid"><div><strong>Stay composed</strong><p>Prioritise tasks and maintain service standards during high-volume events.</p></div><div><strong>Communicate clearly</strong><p>Coordinate with chefs, supervisors, team members and customers from different backgrounds.</p></div><div><strong>Follow process</strong><p>Work safely within operational procedures and escalate issues when needed.</p></div><div><strong>Own the outcome</strong><p>Adapt quickly when plans change instead of waiting for someone else to solve the problem.</p></div></div></div>
    </div></section>

    <section className="education"><div className="container education-grid"><div><p className="section-number">05 / EDUCATION</p><h2>Bachelor of Cybersecurity</h2><p className="edu-copy">Coursework covered network security, data security, cyber law and policy, human factors, risk, system analysis and cybersecurity practice.</p></div><div><h3>La Trobe University</h3><p>Melbourne, Australia</p><strong>Completed June 2026</strong></div></div></section>

    <section className="documentation"><div className="container doc-grid"><div><p className="section-number">WHAT COMES NEXT</p><h2>Published evidence and next learning steps.</h2></div><div><p>The authentication case study now includes the synthetic logs, analysis script, verified output and investigation reasoning. The other academic repositories are summaries of coursework, with original evidence unavailable.</p><ol><li><span>01</span> <a href="https://github.com/shekhawatsurbhi03-bit/soc-monitoring-splunk">Review published SOC case study</a></li><li><span>02</span> Practise explaining the evidence</li><li><span>03</span> Reproduce the analysis in a practice SIEM</li></ol><p className="doc-note">No Splunk screenshots, live incident or tested remediation are claimed for the new case study.</p></div></div></section>

    <section id="contact" className="contact"><div className="container contact-inner"><div><p className="section-number">LET’S CONNECT</p><h2>Looking for a graduate who is honest about what she knows—and serious about learning more?</h2><p>I’m open to graduate and entry-level cybersecurity, SOC and IT support opportunities in Melbourne.</p></div><div className="contact-actions"><a className="button white" href="mailto:shekhawat.surbhi03@gmail.com">Email me</a><a className="contact-link" href="https://github.com/shekhawatsurbhi03-bit" target="_blank" rel="noreferrer">GitHub ↗</a><a className="contact-link" href="https://www.linkedin.com/in/surbhi-shekhawat-51415b268/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></section>
    <footer className="container footer"><span>© 2026 Surbhi Shekhawat</span><span>Cybersecurity portfolio · Melbourne</span></footer>
  </main>
}
