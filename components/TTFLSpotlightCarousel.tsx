"use client";

import { useEffect, useState } from "react";
import { spotlightArticles } from "../lib/spotlight";

export default function TTFLSpotlightCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = spotlightArticles.length;
  const article = spotlightArticles[active];

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % count), 6500);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const move = (direction: number) => setActive((current) => (current + direction + count) % count);

  return (
    <section className="ttfl-spotlight-home" aria-labelledby="ttfl-spotlight-heading">
      <div className="refresh-shell">
        <div className="spotlight-topline">
          <div className="refresh-section-label">01 <span>TTFL Spotlight</span></div>
          <a href="/spotlight" className="spotlight-all-link">All news & updates <span aria-hidden="true">↗</span></a>
        </div>
        <div className="spotlight-home-heading">
          <div>
            <p className="spotlight-eyebrow">The latest from across our company</p>
            <h2 id="ttfl-spotlight-heading">What's happening<br />at <span>TTFL.</span></h2>
          </div>
          <p className="spotlight-heading-copy">Product launches, company announcements and stories from the ventures and services we're building.</p>
        </div>
        <div className="spotlight-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
          <article key={article.slug} className="spotlight-feature" aria-live="polite">
            <div className="spotlight-feature-side">
              <span className="spotlight-feature-index">0{active + 1} <i>/ 0{count}</i></span>
              {article.logoPath ? <img className="spotlight-feature-logo" src={article.logoPath} alt="MAX AI for Schools" /> : <span className="spotlight-feature-mark" aria-hidden="true">TTFL<br />/ NEWS</span>}
            </div>
            <div className="spotlight-feature-content">
              <div className="spotlight-meta"><span>{article.category}</span><span>{article.date}</span></div>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
              <a className="spotlight-read-link" href={article.featureUrl ?? `/spotlight/${article.slug}`} target={article.featureUrl ? "_blank" : undefined} rel={article.featureUrl ? "noopener noreferrer" : undefined}>{article.featureUrl ? "Read the article" : "Read the story"} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="spotlight-feature-controls">
              <button type="button" aria-label="Previous story" onClick={() => move(-1)}>←</button>
              <button type="button" aria-label="Next story" onClick={() => move(1)}>→</button>
            </div>
          </article>
          <div className="spotlight-progress" aria-label={`Story ${active + 1} of ${count}`}>
            {spotlightArticles.map((item, index) => (
              <button key={item.slug} type="button" className={index === active ? "is-active" : ""} aria-label={`Show story ${index + 1}: ${item.title}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}><span /></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
