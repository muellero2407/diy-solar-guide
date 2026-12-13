import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogProjectArticle,
} from '../data/blogArticles';
import { ImageWithFallback } from './ImageWithFallback';

function ArticleDetailCard({
  article,
  isExpanded,
  onToggle,
}: {
  article: BlogProjectArticle;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      id={article.slug}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="p-4 pb-0">
          <ImageWithFallback
            src={article.imageSrc}
            alt={article.imageAlt}
            caption={article.imageCaption}
            aspectClass="aspect-[4/3]"
          />
        </div>

        <div className="p-6 space-y-4">
          {/* Unboxed metadata with typographic separators (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-amber-700">{article.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.locationLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 leading-snug">{article.title}</h3>

          <p className="text-sm text-slate-600 leading-relaxed">{article.seoSubtitle}</p>

          {/* Compact Key Facts Grid */}
          <dl className="grid grid-cols-2 gap-3 py-3 border-y border-slate-200 text-xs">
            {article.keyFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-slate-500">{fact.label}</dt>
                <dd
                  className="font-semibold text-slate-900 mt-0.5 tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* GEO / AI-Search Direct Answer Block */}
          <div className="bg-[#F8F9FA] border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
            {article.summaryForAi}
          </div>
        </div>
      </div>

      {/* Expandable Full Case Study Content */}
      <div className="px-6 pb-6 space-y-4">
        {isExpanded && (
          <div className="pt-2 border-t border-slate-200 space-y-5 text-sm text-slate-700">
            {article.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2.5">
                <h4 className="text-base font-bold text-slate-900">{sec.heading}</h4>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-1.5 pl-4 list-disc text-slate-700">
                    {sec.bullets.map((b) => (
                      <li key={b} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Article FAQ for Rich Snippets & AI Search */}
            <div className="space-y-2.5 pt-3 border-t border-slate-200">
              <h4 className="text-sm font-bold text-slate-900">Häufige Praxisfragen</h4>
              <div className="space-y-2.5">
                {article.faq.map((item) => (
                  <div key={item.question} className="bg-[#F8F9FA] rounded-lg p-3 space-y-1">
                    <div className="text-xs font-semibold text-slate-900">{item.question}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isExpanded ? 'Zuklappen' : 'Bericht lesen'}</span>
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            <a
              href={article.articleUrl}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Fachseite</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <a
            href="#anfrage"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>Fachbetrieb anfragen</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function SectionBlogProjects() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('alle');
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'metalldachziegel-schneelast-projekt',
  ]);

  const filteredArticles =
    selectedCategory === 'alle'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="praxis-blog" className="py-16 lg:py-24 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-medium text-slate-500">
              Praxis-Blog &amp; Kundenprojekte · Speziallösungen für Dach, Stromtarif &amp; Heizung
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Echte Kundenprojekte: Dachziegel, dynamische Stromtarife &amp; Wärmepumpen-HEMS
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Über das klassische Balkonkraftwerk hinaus zeigen unsere Praxisberichte, wie sich
              spezielle Dachpfannen, stündliche Strompreise und Wärmepumpen über moderne
              Energiemanager wirtschaftlich kombinieren lassen.
            </p>
          </div>

          <a
            href="#anfrage"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-amber-700 rounded-lg transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            <span>Eigenes Projekt unverbindlich anfragen</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Kundenprojekte nach Thema filtern"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit"
        >
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {filteredArticles.map((article) => (
              <ArticleDetailCard
                key={article.id}
                article={article}
                isExpanded={expandedIds.includes(article.id)}
                onToggle={() => toggleExpand(article.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-800">
              Für diese Unterkategorie wird der nächste Praxisbericht zu Speicher &amp; Wallbox
              gerade dokumentiert.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('alle')}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Alle Kundenprojekte anzeigen
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
