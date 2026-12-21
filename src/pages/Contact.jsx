import { useState } from "react";
import { PageHeader } from "../components/Journal";

const CONTACT_EMAIL = "kthaker@andrew.cmu.edu";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MY_ADVICE = [
  "Do the best, leave the rest.",
  "Be confident in yourself.",
  "Be proud of how far you have come.",
  "Trust in time.",
  "Don't be afraid to ask for help.",
  "It's okay to make mistakes and fail sometimes.",
  "Put yourself out there and take risks, you won't regret it.",
  "Grow, be independent, and learn.",
  "Be kind to yourself and others.",
  "Never be intimidated in a room full of intelligent people, you are one of them.",
  "It's okay to not know what comes next.",
  "Being uncomfortable means you are growing.",
  "Go with the flow and focus on what is in, not out, of your control.",
  "Travel and explore the world around you, it will help you appreciate different perspectives.",
  "Show up for yourself everyday.",
  "Celebrate every accomplishment, no matter how small.",
  "You'll never know what could have been if you don't try.",
  "Connect with new people, you never know who can become a friend or mentor.",
  "Take time to reflect and be grateful for the good things in your life.",
  "When you feel like giving up, remember why you started.",
  "Think of the people who have supported you and how far you've come.",
  "Count your blessings everyday.",
  "Find something personal that deeply resonates with and drives you.",
  "Be patient and trust the process.",
  "Take on daunting responsibilities, you will find a way to figure it out.",
  "Take a chance on yourself, you are capable of more than you think.",
  "Don't be afraid to speak up and share your ideas, they are valuable.",
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", comment: "" });
  const [status, setStatus] = useState({ message: "", success: false });
  const [adviceIndex, setAdviceIndex] = useState(null);
  const [copied, setCopied] = useState(false);

  function handleGetAdvice() {
    // Pick a different piece of advice than the one currently showing
    let pick = Math.floor(Math.random() * MY_ADVICE.length);
    if (pick === adviceIndex) pick = (pick + 1) % MY_ADVICE.length;
    setAdviceIndex(pick);
  }

  function handleCopyEmail() {
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nameError = name.trim() ? "" : "Please enter your name.";
    const emailError = EMAIL_PATTERN.test(email.trim()) ? "" : "Please enter a valid email.";
    const commentError = comment.trim() ? "" : "Please enter a message.";

    setErrors({ name: nameError, email: emailError, comment: commentError });

    if (nameError || emailError || commentError) {
      setStatus({ message: "Please fix the highlighted fields.", success: false });
      return;
    }

    const subject = encodeURIComponent(`Portfolio contact from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${comment.trim()}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setStatus({ message: "Opening your email app to send this to Khushi...", success: true });
    setName("");
    setEmail("");
    setComment("");
  }

  return (
    <>
      <PageHeader kicker="Contact" title="Send a note" centered>
        Whether it's an opportunity, a project, or just a hello, I'd love to hear from you.
      </PageHeader>

      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <dl className="contact-list">
              <div className="contact-row">
                <dt className="mono">Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  <button type="button" className="text-button mono" onClick={handleCopyEmail}>
                    {copied ? "Copied!" : "Copy"}
                  </button>
                  <span className="visually-hidden" aria-live="polite">{copied ? "Email address copied" : ""}</span>
                </dd>
              </div>
              <div className="contact-row">
                <dt className="mono">LinkedIn</dt>
                <dd><a href="https://www.linkedin.com/in/khushi-thaker108" target="_blank" rel="noreferrer">in/khushi-thaker108</a></dd>
              </div>
              <div className="contact-row">
                <dt className="mono">GitHub</dt>
                <dd><a href="https://github.com/kthaker108" target="_blank" rel="noreferrer">kthaker108</a></dd>
              </div>
              <div className="contact-row">
                <dt className="mono">Based in</dt>
                <dd>Pittsburgh, PA</dd>
              </div>
            </dl>

            <div className="advice sticky note-campus" style={{ "--tilt": "-1.2deg" }}>
              <span className="pin" aria-hidden="true" />
              <span className="kicker">Need some advice?</span>
              <p className="hand advice-text" aria-live="polite">
                {adviceIndex === null
                  ? "Read a piece of advice I've learned and received throughout my personal life."
                  : MY_ADVICE[adviceIndex]}
              </p>
              <button type="button" className="more" onClick={handleGetAdvice}>
                {adviceIndex === null ? "Get advice" : "Another one"}
              </button>
            </div>
          </div>

          <form className="note-form" onSubmit={handleSubmit} noValidate aria-labelledby="form-h">
            <h2 id="form-h" className="form-band">Write to me</h2>
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-error"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <span className="field-error" id="name-error">{errors.name}</span>
              </div>

              <div className="field">
                <label htmlFor="email">Your email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-error"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <span className="field-error" id="email-error">{errors.email}</span>
              </div>
            </div>

            <div className="field">
              <label htmlFor="comment">Your message</label>
              <textarea
                id="comment"
                name="comment"
                rows="6"
                required
                aria-invalid={Boolean(errors.comment)}
                aria-describedby="comment-error"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
              <span className="field-error" id="comment-error">{errors.comment}</span>
            </div>

            <button type="submit" className="more more-primary">Send via email <span aria-hidden="true">→</span></button>
            <p className={"form-status" + (status.success ? " success" : "")} aria-live="polite">{status.message}</p>
          </form>
        </div>
      </section>
    </>
  );
}
