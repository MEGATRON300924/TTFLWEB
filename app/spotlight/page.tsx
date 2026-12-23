import type { Metadata } from "next";
import TTFLHeader from "../../components/TTFLHeader";
import TTFLFooter from "../../components/TTFLFooter";
import { spotlightArticles } from "../../lib/spotlight";

export const metadata: Metadata = {
  title: "TTFL Spotlight | News, Features & Announcements",
  description: "The latest product news, company announcements, launches and updates from The Tron Forge Limited, TTFL Store and the MAX AI Ecosystem.",
  alternates: { canonical: "/spotlight" },
  openGraph: { title: "TTFL Spotlight | The Tron Forge Limited", description: "News, product updates and announcements from across the TTFL ecosystem.", url: "/spotlight", type: "website" }
};

export default function SpotlightPage() {
  return <div className="ttfl-home refresh-home"><TTFLHeader /><main>
    <section className="spotlight-page-hero"><div className="refresh-shell">
      <p className="spotlight-eyebrow">The Tron Forge Limited / Newsroom</p>
      <h1>TTFL <span>Spotlight.</span></h1>
      <p>What's new across our company, ventures, products and services.</p>
    </div></section>
    <section className="spotlight-archive"><div className="refresh-shell">
      <div className="spotlight-archive-heading"><div><span className="spotlight-eyebrow">Latest stories</span><h2>Updates from the forge.</h2></div><span className="spotlight-count">{spotlightArticles.length} STORIES</span></div>
      <div className="spotlight-article-list">
        {spotlightArticles.map((article, index) => <a className="spotlight-article-row" href={`/spotlight/${article.slug}`} key={article.slug}>
          <span className="spotlight-article-number">0{index + 1}</span>
          <div className="spotlight-article-main"><div className="spotlight-meta"><span>{article.category}</span><span>{article.date}</span></div><h3>{article.title}</h3><p>{article.excerpt}</p><span className="spotlight-article-read">Read article ↗</span></div>
          <span className="spotlight-article-arrow" aria-hidden="true">↗</span>
        </a>)}
      </div>
    </div></section>
  </main><TTFLFooter /></div>;
}
