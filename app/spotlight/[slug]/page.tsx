import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TTFLHeader from "../../../components/TTFLHeader";
import TTFLFooter from "../../../components/TTFLFooter";
import { spotlightArticles } from "../../../lib/spotlight";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return spotlightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = spotlightArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Story not found | TTFL Spotlight" };
  return {
    title: `${article.title} | TTFL Spotlight`,
    description: article.excerpt,
    alternates: { canonical: `/spotlight/${article.slug}` },
    openGraph: { title: article.title, description: article.excerpt, url: `/spotlight/${article.slug}`, type: "article", publishedTime: new Date(article.date).toISOString() },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt }
  };
}

export default async function SpotlightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = spotlightArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: new Date(article.date).toISOString(),
    author: { "@type": "Organization", name: "The Tron Forge Limited", url: "https://thetronforge.name.ng/" },
    publisher: { "@type": "Organization", name: "The Tron Forge Limited", url: "https://thetronforge.name.ng/" },
    mainEntityOfPage: `https://thetronforge.name.ng/spotlight/${article.slug}`
  };

  return <div className="ttfl-home refresh-home"><TTFLHeader /><main>
    <nav className="spotlight-breadcrumb refresh-shell" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/spotlight">Spotlight</a><span>/</span><span aria-current="page">{article.category}</span></nav>
    <article className="spotlight-story">
      <header className="spotlight-story-header refresh-shell"><span className="spotlight-eyebrow">{article.category} <i>·</i> {article.date} <i>·</i> {article.readTime}</span><h1>{article.title}</h1><p>{article.excerpt}</p></header>
      <div className="spotlight-story-rule" />
      <div className="spotlight-story-body">
        <div className="spotlight-story-aside"><span>THE TRON FORGE LIMITED</span><span>WE FORGE THE FUTURE.</span></div>
        <div className="spotlight-story-copy">{article.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {article.externalUrl && <a className="spotlight-story-cta" href={article.externalUrl} target="_blank" rel="noopener noreferrer">{article.linkLabel ?? "Explore"} <span aria-hidden="true">↗</span></a>}
          <a className="spotlight-back-link" href="/spotlight">← Back to all stories</a>
        </div>
      </div>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </main><TTFLFooter /></div>;
}
