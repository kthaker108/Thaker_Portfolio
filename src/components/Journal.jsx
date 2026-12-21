import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// A muted, looping screen recording. It plays only while on screen, never
// autoplays for people who prefer reduced motion, and keeps native controls
// so anyone can pause it.
export function DemoVideo({ src, poster, label, caption, ratio, tape }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={`snap plate${tape ? ` tape-${tape}` : ""}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={label}
        style={{ aspectRatio: ratio }}
      />
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  );
}

// A taped-in photo with a handwritten caption.
export function Snap({ src, alt, caption, tilt = 0, ratio, position, tape, className = "" }) {
  return (
    <figure className={`snap ${tape ? `tape-${tape} ` : ""}${className}`} style={{ "--tilt": `${tilt}deg` }}>
      <img src={src} alt={alt} style={{ aspectRatio: ratio, objectPosition: position }} />
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  );
}

// "Read more" style button. Site pages use the router; files (like a PDF)
// and external links open in a new tab.
export function MoreLink({ to, children }) {
  const label = (
    <>
      {children} <span aria-hidden="true">→</span>
    </>
  );
  const isFile = /\.[a-z0-9]+$/i.test(to.split("#")[0]);
  if (to.startsWith("/") && !isFile) return <Link className="more" to={to}>{label}</Link>;
  return <a className="more" href={to} target="_blank" rel="noreferrer">{label}</a>;
}

// One journal entry: facts in the left margin, the story in the middle,
// and an optional photo, video, or handwritten note on the right.
export function Entry({ id, number, stamp, title, standfirst, children, meta = [], points = [], tags, more, aside, note }) {
  const headingId = `${id}-h`;
  return (
    <article className="entry" id={id} aria-labelledby={headingId}>
      <div className="wrap entry-grid">
        <dl className="entry-margin mono">
          {meta.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="entry-body">
          {number && <span className="entry-num">{number}</span>}
          {stamp && <span className="stamp">{stamp}</span>}
          <h3 id={headingId}>{title}</h3>
          {standfirst && <p className="standfirst">{standfirst}</p>}
          {children}
          {points.length > 0 && (
            <ul className="checklist">
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
          {tags && <p className="tags mono">{tags.join(" · ")}</p>}
          {more && <MoreLink to={more.to}>{more.label}</MoreLink>}
        </div>

        {(aside || note) && (
          <div className="entry-aside">
            {aside}
            {note && <p className="hand">{note}</p>}
          </div>
        )}
      </div>
    </article>
  );
}

// A number that counts up from 0 the first time it scrolls into view.
// Screen readers get the final value straight away; the animation is visual only.
export function CountUp({ value, duration = 2200 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduceMotion || !("IntersectionObserver" in window)) {
      setShown(value);
      return;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out: fast, then settles
          setShown(Math.round(eased * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="count-up">
      <span aria-hidden="true" style={{ minWidth: `${String(value).length}ch` }}>{shown}</span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
}

export function PageHeader({ kicker, title, children, centered = false }) {
  return (
    <header className={`page-header${centered ? " centered" : ""}`}>
      <div className="wrap">
        <span className="kicker">{kicker}</span>
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </header>
  );
}
