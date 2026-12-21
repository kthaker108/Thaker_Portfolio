import { useState } from "react";
import { CountUp, PageHeader } from "../components/Journal";

// `id` is the anchor other pages link to, e.g. /experience#ford.
// `hue` picks the card's color family (defined in index.css as .hue-*).
const PROFESSIONAL = [
  {
    id: "ford",
    hue: "blue",
    role: "Product Development Engineer Intern",
    org: "Ford Motor Company",
    date: "May 2026 – July 2026",
    year: "2026",
    team: "Global Tech Strategy",
    tags: ["AI Agents", "User Research", "Tech Strategy"],
    text: "Worked with the Global Tech Strategy Team to conduct initial research through an employee survey, draft actionable use cases to guide development, and build an AI Agent for an internal system that processes and tracks thousands of software portfolio requests for the larger company.",
  },
  {
    id: "cmist",
    hue: "green",
    role: "Undergraduate Research Assistant",
    org: "Carnegie Mellon Institute for Strategy and Technology",
    date: "Sept. 2025 – Dec. 2025",
    year: "Fall 2025",
    tags: ["Data Cleaning", "Research"],
    text: "Worked individually under Professor Justin Canfil to organize and segment data into predefined categories, while identifying duplicates and other inconsistencies to prevent downstream data errors.",
  },
  {
    id: "polysight",
    hue: "rust",
    role: "Software Product Analyst Intern",
    org: "Polysight",
    date: "May 2025 – Aug. 2025",
    year: "Summer 2025",
    tags: ["Product Roadmap", "Figma", "Miro"],
    text: "Collaborated with the CEO, UX designer, and partner teams with tools like Figma and Miro to analyze competitors, write user stories, and translate client and customer insights into actionable product roadmap features.",
  },
  {
    id: "ai-literacy",
    hue: "ochre",
    role: "Generative AI Literacy Researcher",
    org: "Carnegie Mellon University",
    date: "May 2025 – July 2025",
    year: "Summer 2025",
    tags: ["Systematic Review", "AI Policy"],
    text: "Working under Professor Lan's guidance with a team of three others, I conducted a PRISMA-guided systematic literature review of 447 articles across three academic databases, developing Boolean search strategies and screening criteria. This work helped synthesize evidence on AI policy effectiveness in K-12 education and identify critical gaps in classroom AI literacy frameworks.",
  },
  {
    id: "infoscout",
    hue: "plum",
    role: "Software Engineer Intern",
    org: "Infoscout",
    date: "March 2025 – June 2025",
    year: "Spring 2025",
    tags: ["QA Testing", "Web Scraping", "AI"],
    text: "Tested an autonomous web scraping system across 10+ county websites, identifying navigation failures, compatibility issues, and edge cases in website structures. I also implemented fixes, including pop-up handling mechanisms and loop prevention protocols, to improve the accuracy and reliability of AI-powered document retrieval.",
  },
];

// `group` sets the sticky-note color and powers the filter buttons.
const GROUPS = [
  { id: "campus", label: "On campus" },
  { id: "community", label: "Community" },
  { id: "work", label: "At work" },
];

const INVOLVEMENT = [
  { group: "campus", role: "Resident Advisor", org: "Carnegie Mellon University", date: "Aug. 2025 – Present", text: "Fostered a safe and inclusive community through peer mentorship, conflict resolution, and crisis response, while organizing 24+ events throughout the year to support residents' academic and personal growth." },
  { group: "community", role: "Campus Coordinator (President)", org: "BAPS Campus Fellowship", date: "Aug. 2025 – Present", text: "Promoted community and spirituality across the Pittsburgh university cluster, primarily at UPitt and CMU, by hosting social gatherings and cultural festivals that fostered a welcoming and uplifting environment." },
  { group: "campus", role: "Researcher and Designer", org: "Design for America @ CMU", date: "Aug. 2025 – Present", text: "Collaborated with a cross-functional team to research a nonprofit's current standing and challenges, then designed a rebrand strategy to address key organizational problems." },
  { group: "campus", role: "Mentor and Ambassador", org: "Information Systems Sphere @ CMU", date: "Aug. 2025 – Present", text: "Serve as a mentor in the IS Sphere, providing guidance and support to underclassmen, contribute to and attend broader program events, and represent the IS community to prospective students." },
  { group: "community", role: "Regional Administrator", org: "BAPS Swaminarayan Sanstha", date: "May 2024 – Present", text: "Coordinate regional programs and communications across chapters, supporting community initiatives." },
  { group: "campus", role: "Mentor", org: "Women in Product @ CMU", date: "Aug. 2025 – Present", text: "Serve as a mentor in WIP, providing guidance to girls aspiring to break through product, build community, and share personal experiences to support others. " },
  { group: "work", role: "Social Ambassador", org: "Ford Motor Company", date: "May 2026 – July 2026", text: "Created content and represented the intern community at networking events and engagement opportunities." },
  { group: "campus", role: "Tartan Ambassador", org: "Carnegie Mellon University", date: "Jan. 2025 – Oct. 2025", text: "Represent CMU to prospective students and families, leading campus tours and sharing the student experience." },
];

const NOTE_TILTS = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9, -1.8];

export default function Experience() {
  const [filter, setFilter] = useState("all");
  const visible = INVOLVEMENT.filter((item) => filter === "all" || item.group === filter);

  return (
    <>
      <PageHeader kicker="Experience & Involvement" title="Where I've Worked" centered>
        Product, research, and engineering roles, plus the communities I help run.
      </PageHeader>

      <section className="section centered" aria-labelledby="edu-h">
        <div className="wrap">
          <div className="label-box education">
            <span className="mono">Education</span>
            <h2 id="edu-h">Carnegie Mellon University</h2>
            <p>Bachelor of Science in Information Systems, Minor in Artificial Intelligence</p>
            <p className="mono">Expected Dec. 2027 · Pittsburgh, PA</p>
          </div>
          <dl className="stats">
            <div>
              <dt className="mono">Professional roles</dt>
              <dd><CountUp value={PROFESSIONAL.length} /></dd>
            </div>
            <div>
              <dt className="mono">Leadership & involvement</dt>
              <dd><CountUp value={INVOLVEMENT.length} /></dd>
            </div>
            <div>
              <dt className="mono">Articles reviewed in research</dt>
              <dd><CountUp value={447} /></dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="work-h">
        <div className="wrap">
          <div className="section-intro">
            <span className="kicker">Most recent first</span>
            <h2 id="work-h">Professional experience</h2>
          </div>
          <ol className="timeline">
            {PROFESSIONAL.map((item, index) => (
              <li key={item.id} id={item.id} className={`timeline-item hue-${item.hue} ${index % 2 ? "right" : "left"}`}>
                <span className="timeline-when mono" aria-hidden="true">{item.year}</span>
                <span className="timeline-dot" aria-hidden="true" />
                <article className="role-card" aria-labelledby={`${item.id}-h`}>
                  <p className="role-org mono">{item.org}</p>
                  <h3 id={`${item.id}-h`}>{item.role}</h3>
                  <p className="role-meta mono">
                    {item.date}
                    {item.team && <> · {item.team}</>}
                  </p>
                  <p>{item.text}</p>
                  <p className="role-tags mono">{item.tags.join(" · ")}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="involve-h">
        <div className="wrap">
          <div className="section-intro">
            <span className="kicker">Beyond the job</span>
            <h2 id="involve-h">Extracurriculars & other commitments</h2>
          </div>

          <div className="board-filters" role="group" aria-label="Filter commitments">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              All <span className="mono">{INVOLVEMENT.length}</span>
            </button>
            {GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                className={`note-${group.id}`}
                aria-pressed={filter === group.id}
                onClick={() => setFilter(group.id)}
              >
                <span className="swatch" aria-hidden="true" />
                {group.label} <span className="mono">{INVOLVEMENT.filter((item) => item.group === group.id).length}</span>
              </button>
            ))}
          </div>

          <ul className="board" aria-live="polite">
            {visible.map((item) => (
              <li
                key={item.role}
                className={`sticky note-${item.group}`}
                style={{ "--tilt": `${NOTE_TILTS[INVOLVEMENT.indexOf(item) % NOTE_TILTS.length]}deg` }}
              >
                <span className="pin" aria-hidden="true" />
                <p className="sticky-date mono">
                  {item.date}
                  {item.date.endsWith("Present") && <span className="ongoing">ongoing</span>}
                </p>
                <h3>{item.role}</h3>
                <p className="sticky-org">{item.org}</p>
                <p className="sticky-text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
