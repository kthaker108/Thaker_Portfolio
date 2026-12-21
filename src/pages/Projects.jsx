import { Link } from "react-router-dom";
import { CountUp, PageHeader } from "../components/Journal";

// `id` is the anchor other pages link to, e.g. /projects#readest.
// `hue` picks the card's color family (.hue-* in index.css).
const PROJECTS = [
  {
    id: "readest",
    hue: "blue",
    featured: true,
    title: "Readest Guided Reading Pacer",
    type: "Open source",
    stamp: "Merged",
    team: "Team of two",
    text: "On a team of two, I added a guided-reading pacer to Readest, an open-source, cross-platform ebook reader. A highlight moves across the page word by word at an adjustable 40–1000 WPM, turns pages on its own, and works on both EPUBs and PDFs. I built the pacer's timing engine, with pause, speed changes, multi-word highlights, and going back one sentence, and refactored the existing speed-reading mode so both features share its logic. I also used test-driven development to fix PDF-specific bugs. Our PR was merged into the main project.",
    tags: ["TypeScript", "React", "Unit Testing", "TDD"],
    link: "https://github.com/readest/readest/pull/8205",
    linkLabel: "View the merged PR",
  },
  {
    id: "studyshift",
    hue: "plum",
    title: "StudyShift Study Web App",
    type: "Hackathon",
    place: "Atlanta, GA · 2026",
    text: "Built with a team at the 2026 Tapia Conference hackathon, StudyShift turns textbook passages and technical documents into accessible study material for learners with ADHD or dyslexia, including summaries, flowcharts, step-by-step animations, and a Focus mode with a Pomodoro timer. AI-generated content is verified against the original text so every point traces back to its source.",
    tags: ["React", "TypeScript", "Python", "LLMs"],
    link: "https://github.com/MahaZainab/GitGirls_Tapia2026",
  },
  {
    id: "duquesne-incline",
    hue: "green",
    title: "Duquesne Incline Website",
    type: "Course project",
    text: "Designed and built a responsive website for the Duquesne Incline using wireframes, UX planning, and industry-standard front-end development workflows across multiple languages to create an intuitive interface for visitor information.",
    tags: ["HTML", "CSS", "JavaScript", "Java"],
    link: "https://github.com/kthaker108/DuquesneIncline",
  },
  {
    id: "battleship",
    hue: "rust",
    title: "Advanced Battleship",
    type: "Course project",
    text: "Built an OOP-based Battleship game featuring ship placement, turn-based logic, input validation, and an AI opponent with strategic targeting and adaptive tactics, then extended gameplay with power-ups, multiple ship types, and customizable board sizes for a more engaging experience.",
    tags: ["Python"],
    link: "https://github.com/kthaker108/Advanced-Battleship/tree/main",
  },
  {
    id: "asl",
    hue: "ochre",
    title: "ASL Recognition & Learning Tool",
    type: "Hackathon",
    text: "Built an ASL alphabet teaching tool that detects hand signs in real time and guides users through correctly forming each letter. Currently have functionalities for A–D, with potential for the full alphabet and other hand-based communication.",
    tags: ["Python", "OpenCV", "Mediapipe"],
    link: "https://github.com/anvitadn/pinkpankthers",
  },
];

// Places a skill was used. A path makes it a link; plain text otherwise.
const W = {
  readest: ["Readest", "/projects#readest"],
  studyshift: ["StudyShift", "/projects#studyshift"],
  incline: ["Duquesne Incline", "/projects#duquesne-incline"],
  battleship: ["Battleship", "/projects#battleship"],
  asl: ["ASL tool", "/projects#asl"],
  ford: ["Ford", "/experience#ford"],
  polysight: ["Polysight", "/experience#polysight"],
  infoscout: ["Infoscout", "/experience#infoscout"],
  research: ["AI literacy research", "/experience#ai-literacy"],
  dfa: ["Design for America"],
  course: ["CMU coursework"],
};

// Skills from the résumé and projects, grouped. `used` lists where each one shows up.
const TOOLBOX = [
  {
    group: "Languages",
    hue: "blue",
    skills: [
      { name: "Python", used: [W.studyshift, W.battleship, W.asl] },
      { name: "TypeScript", used: [W.readest, W.studyshift] },
      { name: "JavaScript", used: [W.incline] },
      { name: "Java", used: [W.incline] },
      { name: "HTML / CSS", used: [W.incline] },
      { name: "SQL / PostgreSQL", used: [W.course] },
      { name: "C", used: [W.course] },
    ],
  },
  {
    group: "Frameworks & libraries",
    hue: "green",
    skills: [
      { name: "React", used: [W.readest, W.studyshift] },
      { name: "Ruby on Rails", used: [W.course] },
      { name: "OpenCV", used: [W.asl] },
      { name: "MediaPipe", used: [W.asl] },
    ],
  },
  {
    group: "AI",
    hue: "plum",
    skills: [
      { name: "AI agents", used: [W.ford] },
      { name: "Google ADK", used: [W.ford] },
      { name: "LLMs", used: [W.studyshift] },
      { name: "Prompt engineering" },
      { name: "Web scraping & automation", used: [W.infoscout] },
    ],
  },
  {
    group: "Product & design",
    hue: "rust",
    skills: [
      { name: "User stories & roadmaps", used: [W.polysight] },
      { name: "Prototyping & user testing", used: [W.dfa] },
      { name: "Wireframing", used: [W.incline] },
      { name: "Figma", used: [W.polysight, W.dfa] },
      { name: "Miro", used: [W.polysight] },
      { name: "AdobeXD" },
    ],
  },
  {
    group: "Tools",
    hue: "ochre",
    skills: [
      { name: "Git & GitHub", used: [["every project"]] },
      { name: "Jira", used: [W.ford] },
      { name: "Confluence", used: [W.ford] },
      { name: "PowerPoint" },
    ],
  },
  {
    group: "Practices",
    hue: "teal",
    skills: [
      { name: "Test-driven development", used: [W.readest] },
      { name: "Unit testing", used: [W.readest] },
      { name: "Agile / Scrum" },
      { name: "API integration" },
      { name: "Systematic review (PRISMA)", used: [W.research] },
    ],
  },
];

const SOFT_SKILLS = [
  "Interpersonal Communication",
  "Quick Learning",
  "Public Speaking",
  "Time Management",
  "Cross-Team Collaboration",
  "Strategic Thinking",
  "Organization",
  "Open-Mindedness",
];

const SKILL_COUNT = TOOLBOX.reduce((sum, area) => sum + area.skills.length, 0);

function ProjectCard({ project }) {
  return (
    <li id={project.id} className={`project-card hue-${project.hue}${project.featured ? " featured" : ""}`}>
      <div className="project-head">
        <span className="mono project-type">{project.type}</span>
        {project.stamp && <span className="stamp">{project.stamp}</span>}
        <h3>{project.title}</h3>
        {(project.team || project.place) && (
          <p className="mono project-meta">{[project.team, project.place].filter(Boolean).join(" · ")}</p>
        )}
        {project.note && <p className="hand project-note">{project.note}</p>}
      </div>
      <div className="project-body">
        <p>{project.text}</p>
        <p className="mono project-tags">{project.tags.join(" · ")}</p>
        <a className="more" href={project.link} target="_blank" rel="noreferrer">
          {project.linkLabel || "View on GitHub"} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </li>
  );
}

function UsedIn({ used }) {
  if (!used) return null;
  return (
    <span className="used-in">
      {used.map(([label, to], index) => (
        <span key={label}>
          {index > 0 && ", "}
          {to ? <Link to={to}>{label}</Link> : label}
        </span>
      ))}
    </span>
  );
}

export default function Projects() {
  return (
    <>
      <PageHeader kicker="Projects & Skills" title="What I've Built" centered>
        Open source, hackathons, and course projects, with links to the code.
      </PageHeader>

      <section className="section" aria-labelledby="projects-h">
        <div className="wrap">
          <h2 id="projects-h" className="visually-hidden">Projects</h2>
          <ul className="project-grid">
            {PROJECTS.map((project) => <ProjectCard key={project.id} project={project} />)}
          </ul>
        </div>
      </section>

      <section className="section skills-section" aria-labelledby="skills-h">
        <div className="wrap">
          <div className="section-intro">
            <span className="kicker">The toolbox</span>
            <h2 id="skills-h">Skills</h2>
            <p className="toolbox-sum">
              <strong><CountUp value={SKILL_COUNT} /></strong> skills across {TOOLBOX.length} areas, and where each one shows up in my work.
            </p>
          </div>

          <ul className="toolbox">
            {TOOLBOX.map((area) => (
              <li key={area.group} className={`skill-card hue-${area.hue}`}>
                <h3 className="skill-card-head">
                  <span>{area.group}</span>
                  <span className="skill-count mono" aria-hidden="true">
                    {String(area.skills.length).padStart(2, "0")}
                  </span>
                  <span className="visually-hidden">, {area.skills.length} skills</span>
                </h3>
                <ul className="skill-list">
                  {area.skills.map((skill) => (
                    <li key={skill.name}>
                      <span className="skill-name">{skill.name}</span>
                      <UsedIn used={skill.used} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="soft-skills">
            <h3 className="kicker">How I work</h3>
            <ul>
              {SOFT_SKILLS.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
