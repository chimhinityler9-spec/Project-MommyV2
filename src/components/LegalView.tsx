import { Fragment, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { POLICY_LABELS, POLICY_TITLES, POLICY_URLS, type PolicySlug } from '../lib/constants';
import type { AppRoute } from '../lib/helpers';

interface LegalViewProps {
  route: PolicySlug;
  onNavigate: (route: AppRoute) => void;
}

function renderInlineNodes(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={`${keyPrefix}-c-${idx}`}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${keyPrefix}-s-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={`${keyPrefix}-t-${idx}`}>{part}</Fragment>;
  });
}

function renderParagraph(text: string, key: string): ReactNode {
  const lead = /^([A-Z][^:]{2,79}):\s+(.+)$/.exec(text);
  if (lead && !/^(https?|Last Updated|Management)$/.test(lead[1])) {
    return (
      <p key={key}>
        <strong>{lead[1]}:</strong> {renderInlineNodes(lead[2], key)}
      </p>
    );
  }
  return <p key={key}>{renderInlineNodes(text, key)}</p>;
}

interface ParsedBullet {
  text: string;
  children: string[];
}

type PolicyBlock =
  | { type: 'meta'; lines: string[] }
  | { type: 'h2'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: ParsedBullet[] };

function parsePolicy(text: string, title: string): { blocks: PolicyBlock[]; headings: Array<{ id: string; text: string }> } {
  const lines = text
    .replaceAll('\r\n', '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''));

  const blocks: PolicyBlock[] = [];
  const headings: Array<{ id: string; text: string }> = [];
  let metaLines: string[] | null = null;
  let currentList: ParsedBullet[] | null = null;
  let seenContent = false;
  let sectionCount = 0;

  const flushList = () => {
    if (currentList) {
      blocks.push({ type: 'ul', items: currentList });
      currentList = null;
    }
  };

  const flushMeta = () => {
    if (metaLines) {
      blocks.push({ type: 'meta', lines: metaLines });
      metaLines = null;
    }
  };

  for (const raw of lines) {
    const line = raw.replace(/^#{1,3}\s*/, '').trim();
    if (!line || /^---\s*$/.test(line)) {
      flushList();
      continue;
    }

    if (
      !seenContent &&
      line === line.toUpperCase() &&
      /[A-Z]/.test(line) &&
      line.length <= 60 &&
      line.toUpperCase().includes(title.split(' ')[0].toUpperCase())
    ) {
      continue;
    }

    if (!seenContent && /^(Last Updated|Management|Effective|Copyright)\b/i.test(line)) {
      if (!metaLines) metaLines = [];
      metaLines.push(line);
      continue;
    }

    flushMeta();
    seenContent = true;

    const bullet = /^(\s*)(?:[*•-])\s+(.+)$/.exec(raw);
    if (bullet) {
      if (!currentList) currentList = [];
      if (bullet[1].length >= 2 && currentList.length > 0) {
        currentList[currentList.length - 1].children.push(bullet[2]);
      } else {
        currentList.push({ text: bullet[2], children: [] });
      }
      continue;
    }

    flushList();

    if (/^\d+\.\s+\S/.test(line) && line.length <= 90 && !/[.,;]$/.test(line)) {
      sectionCount += 1;
      const id = `section-${sectionCount}`;
      headings.push({ id, text: line });
      blocks.push({ type: 'h2', id, text: line });
      continue;
    }

    blocks.push({ type: 'p', text: line });
  }

  flushMeta();
  flushList();

  return { blocks, headings };
}

export function LegalView({ route, onNavigate }: LegalViewProps) {
  const title = POLICY_TITLES[route];
  const [rawText, setRawText] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState<string>('');
  const activeTabRef = useRef<HTMLAnchorElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    activeTabRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [route]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    setRawText(null);
    setActiveId('');

    fetch(POLICY_URLS[route])
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error(String(res.status)))))
      .then((text) => {
        if (!cancelled) {
          setRawText(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [route]);

  const parsed = useMemo(() => {
    if (!rawText) return { blocks: [] as PolicyBlock[], headings: [] as Array<{ id: string; text: string }> };
    return parsePolicy(rawText, title);
  }, [rawText, title]);

  useEffect(() => {
    if (!rawText || parsed.headings.length < 3) return;
    const container = copyRef.current;
    if (!container) return;

    const hash = window.location.hash;
    if (/^#section-\d+$/.test(hash)) {
      const target = container.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (!('IntersectionObserver' in window)) return;
    const headingEls = Array.from(container.querySelectorAll('h2'));
    const visible = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        const current =
          headingEls.find((el) => visible.has(el)) ||
          [...headingEls].reverse().find((el) => el.getBoundingClientRect().top < 120);
        if (current?.id) setActiveId(current.id);
      },
      { rootMargin: '-80px 0px -60% 0px' }
    );

    headingEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rawText, parsed.headings.length]);

  const handleNavClick = (target: AppRoute) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(target);
  };

  const handleTocClick = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, '', `#${id}`);
    const el = document.getElementById(id);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const showToc = !loading && !error && parsed.headings.length >= 3;

  return (
    <div className="legal-screen">
      <header className="docs-header legal-header">
        <a className="docs-wordmark" href="/" aria-label="Project Mommy home" onClick={handleNavClick('home')}>
          Project Mommy
        </a>
        <div className="docs-header-title">Legal</div>
        <a className="legal-header-link" href="/docs/" onClick={handleNavClick('docs')}>
          Docs
        </a>
      </header>

      <nav className="legal-tabs" aria-label="Policies">
        {POLICY_LABELS.map(([slug, label]) => (
          <a
            key={slug}
            ref={slug === route ? activeTabRef : undefined}
            href={`/${slug}/`}
            aria-current={slug === route ? 'page' : undefined}
            onClick={handleNavClick(slug)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="legal-layout">
        <article className="legal">
          <h1 className="legal-title" tabIndex={-1}>
            {title}
          </h1>
          <div ref={copyRef} className={`legal-copy ${rawText ? 'is-ready' : ''}`} aria-busy={loading ? 'true' : 'false'}>
            {loading && <p className="legal-loading">Loading…</p>}
            {error && <p className="legal-loading">This policy couldn’t be loaded. Try refreshing the page.</p>}
            {rawText &&
              parsed.blocks.map((block, idx) => {
                if (block.type === 'meta') {
                  return (
                    <div key={`meta-${idx}`} className="legal-meta">
                      {block.lines.map((line, lIdx) => renderParagraph(line, `meta-${idx}-${lIdx}`))}
                    </div>
                  );
                }
                if (block.type === 'h2') {
                  return (
                    <h2 key={block.id} id={block.id}>
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={`ul-${idx}`}>
                      {block.items.map((item, itemIdx) => {
                        const lead = /^([A-Z][^:]{2,79}):\s+(.+)$/.exec(item.text);
                        return (
                          <li key={`li-${idx}-${itemIdx}`}>
                            {lead ? (
                              <>
                                <strong>{lead[1]}:</strong> {renderInlineNodes(lead[2], `li-${idx}-${itemIdx}`)}
                              </>
                            ) : (
                              renderInlineNodes(item.text, `li-${idx}-${itemIdx}`)
                            )}
                            {item.children.length > 0 && (
                              <ul>
                                {item.children.map((sub, subIdx) => {
                                  const subLead = /^([A-Z][^:]{2,79}):\s+(.+)$/.exec(sub);
                                  return (
                                    <li key={`sub-${idx}-${itemIdx}-${subIdx}`}>
                                      {subLead ? (
                                        <>
                                          <strong>{subLead[1]}:</strong>{' '}
                                          {renderInlineNodes(subLead[2], `sub-${idx}-${itemIdx}-${subIdx}`)}
                                        </>
                                      ) : (
                                        renderInlineNodes(sub, `sub-${idx}-${itemIdx}-${subIdx}`)
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return renderParagraph(block.text, `p-${idx}`);
              })}
          </div>
        </article>

        <aside className="legal-toc" hidden={!showToc}>
          <div className="docs-toc-title">On this page</div>
          <nav className="docs-toc-nav" aria-label="On this page">
            {parsed.headings.map((h) => (
              <a
                key={h.id}
                className={`docs-toc-link ${activeId === h.id ? 'is-active' : ''}`}
                href={`#${h.id}`}
                onClick={handleTocClick(h.id)}
              >
                {h.text}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
