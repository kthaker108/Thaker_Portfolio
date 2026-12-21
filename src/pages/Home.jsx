import { Link } from "react-router-dom";
import headshot from "../assets/photos/headshot.jpeg";
import conference from "../assets/photos/conference.jpeg";
import views from "../assets/photos/views.jpg";
import hiking from "../assets/photos/hiking.jpeg";
import kayak from "../assets/photos/kayak.jpeg";
import coffee from "../assets/photos/coffee.jpeg";
import ford from "../assets/photos/ford.jpeg";
import pacerVideo from "../assets/videos/readest-pacer.mp4";
import pacerPoster from "../assets/videos/readest-pacer-poster.jpg";
import { DemoVideo, Entry, MoreLink, Snap } from "../components/Journal";

const ROUTE = [
  { place: "Philadelphia", note: "Home" },
  { place: "Pittsburgh", note: "CMU" },
];

const CONTENTS = [
  { href: "#ford", title: "An AI agent at Ford", note: "summer '26" },
  { href: "#readest", title: "A merged PR to Readest", note: "open source" },
  { href: "#studyshift", title: "StudyShift at Tapia", note: "hackathon '26" },
  { href: "#also", title: "Also: product, research, engineering", note: "2025" },
];

const ALSO = [
  { when: "Product · 2025", role: "Software Product Analyst Intern", org: "Polysight", to: "/experience#polysight", text: "Competitor analysis, user stories, and roadmap features with the CEO and UX designer." },
  { when: "Research · 2025", role: "AI literacy review", org: "Carnegie Mellon", to: "/experience#ai-literacy", text: "A PRISMA-guided review of 447 articles on AI policy in K-12 education." },
  { when: "Engineering · 2025", role: "Software Engineer Intern", org: "Infoscout", to: "/experience#infoscout", text: "Tested an AI web-scraping system across 10+ county websites and fixed pop-up and loop failures." },
];

const PINS = [
  { src: views, alt: "Khushi looking out over the water in Galway, Ireland", caption: "Travelling in Galway, Ireland", tilt: -2, tape: "plum" },
  { src: hiking, alt: "Khushi on a hike by a waterfall", caption: "Hiking in Upstate NY", tilt: 1.5, tape: "orange" },
  { src: kayak, alt: "Kayaking on Lake Tahoe", caption: "Kayaking on Lake Tahoe", tilt: -1, tape: "blue", position: "50% 90%" },
  { src: coffee, alt: "Iced coffees at a cafe in Pittsburgh", caption: "Exploring Cafes in Pittsburgh", tilt: 2, tape: "pink" },
];

export default function Home() {
  return (
    <>
      <section className="cover" aria-labelledby="name">
        <div className="wrap cover-grid">
          <div>
            <div className="label-box mono">
              <span>Profile</span>
              <span>Carnegie Mellon · IS · AI · Graduating Fall, 2027</span>
            </div>
            <span className="kicker">Product · AI · Building</span>
            <h1 id="name">Khushi Thaker</h1>
            <p className="lede">
              Figures out what people actually need, decides what's worth building, and then <mark>builds it</mark>.
            </p>

            <ol className="route" aria-label="Places so far">
              {ROUTE.map((stop) => (
                <li key={stop.place}>
                  <b>{stop.place}</b>
                  <span className="mono">{stop.note}</span>
                </li>
              ))}
            </ol>

            <nav className="contents" aria-labelledby="contents-title">
              <span className="mono contents-title" id="contents-title">Highlighted on this page</span>
              <ol>
                {CONTENTS.map((item, index) => (
                  <li key={item.href}>
                    <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                    <a href={item.href}>{item.title}</a>
                    <span className="mono">{item.note}</span>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <Snap
            src={headshot}
            alt="Khushi Thaker, smiling, in a black blazer"
            caption="Hi, I'm Khushi!"
            tilt={1.4}
            ratio="4 / 5"
            position="50% 50%"
            className="cover-photo"
            tape="blue"
          />
        </div>
      </section>

      <h2 className="visually-hidden">Selected work</h2>

      <Entry
        id="ford"
        number="Entry 01"
        title="Asking employees first, then building the agent"
        standfirst="At Ford, the work started with a survey and ended with an AI agent running inside an internal system."
        meta={[["Dates", "May – Jul 2026"], ["Company", "Ford Motor Company"], ["Team", "Global Tech Strategy"]]}
        points={[
          "Began with initial research through an employee survey",
          "Turned what I learned into actionable use cases to guide development",
          "Built two prototypes of an AI agent for an internal system that processes and tracks thousands of software portfolio requests for the wider company",
        ]}
        tags={["Product Development Engineer Intern", "AI agents", "user research", "tech strategy"]}
        more={{ to: "/experience#ford", label: "Read more about my time at Ford" }}
        note="research → use cases → agent"
        aside={
          <Snap
            src={ford}
            alt="Khushi, on the left, with two others in front of a large Ford logo"
            caption="Ford, summer '26"
            tilt={-2.5}
            ratio="1 / 1"
            position="50% 40%"
            tape="pink"
          />
        }
      />

      <Entry
        id="readest"
        number="Entry 02"
        stamp="Merged"
        title="Keeping your place on the page"
        standfirst="Readest's existing speed-reading mode flashed words in the center of the screen. This pacer keeps the page and moves a highlight instead."
        meta={[
          ["Repo", "readest/readest"],
          ["Pull request", <a key="pr" href="https://github.com/readest/readest/pull/8205" target="_blank" rel="noreferrer">#8205</a>],
          ["Team", "2 people"],
        ]}
        points={[
          "Built the pacer's timing engine, which decides which word is highlighted and when to move on, from 40 to 1000 words per minute",
          "Refactored the existing speed-reading mode so both features share the same logic",
          "PDFs were the hard part: wrote a failing test for each bug, then fixed it",
        ]}
        tags={["Readest, an open-source ebook reader", "TypeScript", "React", "TDD"]}
        more={{ to: "/projects#readest", label: "Read more about Readest" }}
        aside={
          <DemoVideo
            src={pacerVideo}
            poster={pacerPoster}
            ratio="1280 / 968"
            tape="green"
            label="Screen recording of Readest's pacer: Pacer Mode is turned on from the menu, a highlight moves across the page word by word while the speed is adjusted, and the reader turns to Chapter V on its own."
            caption="the pacer in Readest: turn it on, adjust the speed, and it turns the page for you"
          />
        }
      />

      <Entry
        id="studyshift"
        number="Entry 03"
        title="StudyShift"
        standfirst="Built at the Tapia Conference hackathon: turns textbook passages into accessible study material for learners with ADHD or dyslexia."
        meta={[["Place", "Atlanta, GA"], ["Event", "Tapia Conference hackathon"], ["Year", "2026"]]}
        points={[
          "Summaries, flowcharts, step-by-step animations, and a Focus mode with a Pomodoro timer",
          "AI-generated content is checked against the original text, so every point traces back to its source",
        ]}
        tags={["React", "TypeScript", "Python", "LLMs"]}
        more={{ to: "/projects#studyshift", label: "Read more about StudyShift" }}
        aside={
          <Snap src={conference} alt="Khushi at the 2026 Tapia Conference" caption="Tapia 2026, Atlanta" tape="yellow" tilt={1.5} ratio="4 / 5" position="50% 50%" />
        }
      />

      <section className="section" id="also" aria-labelledby="also-h">
        <div className="wrap">
          <h2 id="also-h">Also in this profile</h2>
          <table className="log">
            <thead>
              <tr><th scope="col">When</th><th scope="col">Role</th><th scope="col">Notes</th></tr>
            </thead>
            <tbody>
              {ALSO.map((row) => (
                <tr key={row.role}>
                  <td className="when mono">{row.when}</td>
                  <td><Link to={row.to} className="log-role">{row.role}</Link>{row.org}</td>
                  <td>{row.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="section-end">
            <MoreLink to="/experience">See all experience and involvement</MoreLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="desk-h">
        <div className="wrap">
          <h2 id="desk-h">Away from the desk</h2>
          <p className="standfirst">Travel, hikes, books, baking, and dance.</p>
          <div className="pins">
            {PINS.map((pin) => (
              <Snap key={pin.caption} {...pin} ratio="3 / 4" />
            ))}
          </div>
          <div className="section-end">
            <MoreLink to="/fun">More beyond the resume</MoreLink>
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="hire-h">
        <div className="wrap">
          <h2 id="hire-h">Hiring for product, AI, or engineering?</h2>
          <p><a className="big-link" href="mailto:kthaker@andrew.cmu.edu">kthaker@andrew.cmu.edu</a></p>
          <div className="button-row">
            <MoreLink to="/contact">Get in touch</MoreLink>
          </div>
        </div>
      </section>
    </>
  );
}
