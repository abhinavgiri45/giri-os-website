import React, { useMemo, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { GIRI_DOCS, DocArticle } from '../data/docs';
import { CodeBlock } from '../components/CodeBlock';
import { PageHeader } from '../components/PageHeader';

interface DocsPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<DocArticle['category']> = [
  'Getting Started',
  'Installation & Setup',
  'Using Giri OS',
  'Engineering & Linux Architecture',
];

export const DocsPage: React.FC<DocsPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<string>(GIRI_DOCS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const found = GIRI_DOCS.find((d) => d.slug === hash || d.id === hash);
      if (found) setSelectedId(found.id);
    }
  }, []);

  const current = GIRI_DOCS.find((d) => d.id === selectedId) || GIRI_DOCS[0];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GIRI_DOCS;
    return GIRI_DOCS.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const currentIndex = GIRI_DOCS.findIndex((d) => d.id === current.id);
  const prevArticle = currentIndex > 0 ? GIRI_DOCS[currentIndex - 1] : null;
  const nextArticle = currentIndex < GIRI_DOCS.length - 1 ? GIRI_DOCS[currentIndex + 1] : null;

  const selectArticle = (article: DocArticle) => {
    setSelectedId(article.id);
    window.history.replaceState({}, '', `/docs#${article.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatInline = (text: string): React.ReactNode[] => {
    const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith('**') && tok.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-giri-text">
            {tok.slice(2, -2)}
          </strong>
        );
      }
      if (tok.startsWith('`') && tok.endsWith('`')) {
        return (
          <code
            key={i}
            className="rounded border border-giri-border bg-giri-surfaceSubtle px-1.5 py-0.5 font-mono text-xs text-giri-accentText"
          >
            {tok.slice(1, -1)}
          </code>
        );
      }
      const linkMatch = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        if (href.startsWith('/')) {
          return (
            <a
              key={i}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(href);
              }}
              className="font-medium text-giri-accentText underline-offset-4 hover:underline"
            >
              {label}
            </a>
          );
        }
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-giri-accentText underline-offset-4 hover:underline"
          >
            {label}
          </a>
        );
      }
      return <React.Fragment key={i}>{tok}</React.Fragment>;
    });
  };

  const renderMarkdown = (content: string) => {
    const segments = content.split(/(```[\s\S]*?```)/g);
    return segments.map((seg, idx) => {
      if (seg.startsWith('```')) {
        const lines = seg.slice(3, -3).trim().split('\n');
        const lang = lines[0]?.trim() || 'bash';
        const code = lines.slice(1).join('\n');
        return (
          <div key={idx} className="my-5">
            <CodeBlock code={code} language={lang} />
          </div>
        );
      }

      return (
        <div key={idx} className="space-y-4">
          {seg.split('\n\n').map((block, bIdx) => {
            const trimmed = block.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith('# ')) {
              return (
                <h2
                  key={bIdx}
                  className="font-display text-2xl sm:text-3xl font-bold text-giri-text border-b border-giri-border pb-3 pt-2"
                >
                  {trimmed.slice(2)}
                </h2>
              );
            }
            if (trimmed.startsWith('### ')) {
              return (
                <h3 key={bIdx} className="font-display text-xl font-bold text-giri-text pt-4">
                  {trimmed.slice(4)}
                </h3>
              );
            }
            if (trimmed.startsWith('#### ')) {
              return (
                <h4 key={bIdx} className="font-display text-base font-semibold text-giri-accentText pt-2">
                  {trimmed.slice(5)}
                </h4>
              );
            }
            if (trimmed.startsWith('|')) {
              const rows = trimmed
                .split('\n')
                .filter((r) => r.trim().startsWith('|') && !r.includes(':---'));
              if (rows.length >= 2) {
                const headers = rows[0]
                  .split('|')
                  .map((c) => c.trim())
                  .filter(Boolean);
                const body = rows.slice(1).map((r) =>
                  r
                    .split('|')
                    .map((c) => c.trim())
                    .filter(Boolean)
                );
                return (
                  <div key={bIdx} className="overflow-x-auto my-4">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-giri-border font-mono text-xs text-giri-muted">
                          {headers.map((h) => (
                            <th key={h} className="py-2 pr-4">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-giri-border">
                        {body.map((cols, rIdx) => (
                          <tr key={rIdx}>
                            {cols.map((c, cIdx) => (
                              <td key={cIdx} className="py-2.5 pr-4 text-giri-secondary">
                                {formatInline(c)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
            }
            if (trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) {
              const lines = trimmed.split('\n');
              return (
                <ul key={bIdx} className="space-y-2 pl-5 list-disc text-sm sm:text-base text-giri-secondary">
                  {lines.map((line, lIdx) => (
                    <li key={lIdx}>
                      {formatInline(line.replace(/^(-\s+|\d+\.\s+)/, ''))}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={bIdx} className="text-sm sm:text-base leading-relaxed text-giri-secondary">
                {formatInline(trimmed)}
              </p>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className="bg-giri-bg theme-transition">
      <PageHeader
        eyebrow="Engineering Reference"
        title="Documentation"
        description="Architectural handbooks covering Giri Space usage, live-build configuration, Calamares installation internals, and open-source contribution."
        badgeText={`${GIRI_DOCS.length} Guides`}
        badgeTone="cyan"
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-20 bg-giri-bgSecondary theme-transition">
        <div className="giri-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="giri-panel p-5 space-y-6 lg:sticky lg:top-24">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-giri-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search documentation articles"
                  placeholder="Search docs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full min-h-[40px] rounded-lg border border-giri-border bg-giri-surfaceSubtle pl-9 pr-8 text-xs text-giri-text placeholder-giri-muted focus:border-giri-accent focus:outline-none theme-transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-giri-muted hover:text-giri-text"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <nav aria-label="Documentation articles" className="space-y-5">
                {CATEGORIES.map((cat) => {
                  const list = filtered.filter((a) => a.category === cat);
                  if (list.length === 0) return null;
                  return (
                    <div key={cat} className="space-y-1.5">
                      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-giri-muted">
                        {cat}
                      </h2>
                      <ul className="space-y-1">
                        {list.map((art) => {
                          const active = art.id === current.id;
                          return (
                            <li key={art.id}>
                              <button
                                type="button"
                                onClick={() => selectArticle(art)}
                                className={`w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                                  active
                                    ? 'bg-giri-surfaceSubtle font-semibold text-giri-accentText'
                                    : 'text-giri-secondary hover:bg-giri-surfaceSubtle hover:text-giri-text'
                                }`}
                              >
                                {art.title}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 xl:col-span-9 giri-panel p-6 sm:p-10">
            <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs text-giri-muted border-b border-giri-border pb-4">
              <span className="text-giri-accentText">{current.category}</span>
              <span aria-hidden="true">/</span>
              <span>{current.readingTime}</span>
              <span aria-hidden="true">/</span>
              <span>{current.author}</span>
            </div>

            {renderMarkdown(current.content)}

            <div className="mt-10 flex flex-col gap-3 border-t border-giri-border pt-6 sm:flex-row sm:justify-between">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => selectArticle(prevArticle)}
                  className="giri-btn-secondary justify-start text-xs"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="truncate max-w-[220px]">{prevArticle.title}</span>
                </button>
              ) : (
                <span />
              )}

              {nextArticle && (
                <button
                  type="button"
                  onClick={() => selectArticle(nextArticle)}
                  className="giri-btn-secondary justify-end text-xs"
                >
                  <span className="truncate max-w-[220px]">{nextArticle.title}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
