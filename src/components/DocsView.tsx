import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { DOCS } from '../lib/constants';
import type { AppRoute } from '../lib/helpers';
import {
  extractFunctionSections,
  extractFunctionSource,
  extractLibraryOverviewSource,
  renderInlineMarkdown,
  renderMarkdownDocument,
  type DocFunctionSection,
} from '../lib/markdown';

interface DocsViewProps {
  onNavigateHome: (route: AppRoute) => void;
  onAnnounce: (msg: string) => void;
}

interface SearchEntry {
  page: string;
  library: string;
  name: string;
  summary: string;
  kind: 'Library' | 'Function';
}

const VALID_PAGES = new Set(DOCS.map(([slug]) => slug));
const DOC_TITLES = new Map(DOCS);
const docCache = new Map<string, string>();

async function loadDocument(page: string): Promise<string> {
  const cached = docCache.get(page);
  if (cached !== undefined) return cached;
  const response = await fetch(`/docs-md/${page}.md`);
  if (!response.ok) throw new Error('Missing document');
  const source = await response.text();
  docCache.set(page, source);
  return source;
}

function getDocsParamsFromUrl(): { page: string; func: string } {
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page') || 'README';
  const page = VALID_PAGES.has(rawPage) ? rawPage : 'README';
  const func = params.get('function') || '';
  return { page, func };
}

function scoreResult(entry: SearchEntry, query: string): number {
  const name = entry.name.toLowerCase();
  const library = entry.library.toLowerCase();
  const summary = entry.summary.toLowerCase();
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  if (name.includes(query)) return 2;
  if (library.startsWith(query)) return 3;
  if (library.includes(query)) return 4;
  if (summary.includes(query)) return 5;
  return 99;
}

export function DocsView({ onNavigateHome, onAnnounce }: DocsViewProps) {
  const [{ page, func }, setDocLocation] = useState(getDocsParamsFromUrl);
  const [source, setSource] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [navState, setNavState] = useState<'idle' | 'navigating' | 'done' | 'resetting'>('idle');
  const [menuOpen, setMenuOpen] = useState(false);
  const [libraryIndex, setLibraryIndex] = useState<Map<string, DocFunctionSection[]>>(() => new Map());
  const [searchEntries, setSearchEntries] = useState<SearchEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTocId, setActiveTocId] = useState('');
  const [renderKey, setRenderKey] = useState('');

  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const renderSeqRef = useRef(0);
  const progressTimerRef = useRef(0);
  const searchPromiseRef = useRef<Promise<void> | null>(null);
  const lastRenderKeyRef = useRef('');

  const ensureSearchIndex = useCallback(() => {
    if (searchPromiseRef.current) return searchPromiseRef.current;
    searchPromiseRef.current = Promise.all(
      DOCS.map(async ([slug, library]) => {
        const docText = await loadDocument(slug);
        const functions = extractFunctionSections(docText);
        const entries: SearchEntry[] = [
          {
            page: slug,
            library,
            name: library,
            summary: slug === 'README' ? 'Environment API reference' : `${library} library`,
            kind: 'Library',
          },
          ...functions.map((item) => ({
            page: slug,
            library,
            name: item.name,
            summary: item.summary,
            kind: 'Function' as const,
          })),
        ];
        return { slug, functions, entries };
      })
    )
      .then((pages) => {
        const nextMap = new Map<string, DocFunctionSection[]>();
        const allEntries: SearchEntry[] = [];
        for (const p of pages) {
          nextMap.set(p.slug, p.functions);
          allEntries.push(...p.entries);
        }
        setLibraryIndex(nextMap);
        setSearchEntries(allEntries);
      })
      .catch(() => {
        searchPromiseRef.current = null;
      });
    return searchPromiseRef.current;
  }, []);

  useEffect(() => {
    void ensureSearchIndex();
  }, [ensureSearchIndex]);

  useEffect(() => {
    const onPopState = () => {
      if (window.location.pathname.startsWith('/docs')) {
        setDocLocation(getDocsParamsFromUrl());
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === '/' && !/INPUT|TEXTAREA/.test((document.activeElement as HTMLElement | null)?.tagName || '')) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (
        event.key === 'Escape' &&
        menuOpen &&
        !(event.target as HTMLElement | null)?.closest?.('.docs-search')
      ) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const seq = ++renderSeqRef.current;
    window.clearTimeout(progressTimerRef.current);
    setNavState('navigating');
    setLoadError(false);

    loadDocument(page)
      .then((text) => {
        if (seq !== renderSeqRef.current) return;
        const functions = extractFunctionSections(text);
        setLibraryIndex((prev) => {
          const next = new Map(prev);
          next.set(page, functions);
          return next;
        });

        const hasFunc = Boolean(func && extractFunctionSource(text, func));
        const activeFunc = hasFunc ? func : '';
        const nextKey = `${page}\n${activeFunc}`;
        const entering = nextKey !== lastRenderKeyRef.current;
        lastRenderKeyRef.current = nextKey;
        if (entering) setRenderKey(nextKey);

        setSource(text);
        document.title = `${activeFunc || DOC_TITLES.get(page) || 'Docs'} · Project Mommy Docs`;

        requestAnimationFrame(() => {
          if (window.location.hash) {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        });
      })
      .catch(() => {
        if (seq !== renderSeqRef.current) return;
        setSource(null);
        setLoadError(true);
      })
      .finally(() => {
        if (seq === renderSeqRef.current) {
          setNavState('done');
          progressTimerRef.current = window.setTimeout(() => {
            setNavState('resetting');
            requestAnimationFrame(() =>
              requestAnimationFrame(() => setNavState('idle'))
            );
          }, 380);
        }
      });
  }, [page, func]);

  const navigateDocUrl = useCallback(
    (url: string, event?: MouseEvent<HTMLAnchorElement>, fromMenu = false) => {
      if (event && (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
        return;
      }
      event?.preventDefault();
      window.history.pushState(null, '', url);
      setDocLocation(getDocsParamsFromUrl());
      if (fromMenu) {
        setMenuOpen(false);
        requestAnimationFrame(() => {
          const h1 = contentRef.current?.querySelector('h1');
          if (h1) {
            (h1 as HTMLElement).tabIndex = -1;
            (h1 as HTMLElement).focus({ preventScroll: true });
          }
        });
      }
    },
    []
  );

  const functions = useMemo(() => libraryIndex.get(page) || [], [libraryIndex, page]);

  const selectedFunctionSource = useMemo(() => {
    if (!source || !func) return null;
    return extractFunctionSource(source, func);
  }, [source, func]);

  const activeFunction = selectedFunctionSource ? func : '';

  const renderedDoc = useMemo(() => {
    if (!source) return null;
    const markdownSource = selectedFunctionSource ?? extractLibraryOverviewSource(source);
    const functionIdMap = new Map(functions.map((item) => [item.id, item.name]));
    return renderMarkdownDocument(markdownSource, {
      page,
      func: activeFunction,
      functionIdMap,
      onDocLinkClick: (url, e) => navigateDocUrl(url, e),
      onAnnounce,
    });
  }, [source, selectedFunctionSource, functions, page, activeFunction, navigateDocUrl, onAnnounce]);

  const tocSections = useMemo(() => {
    if (!renderedDoc) return [];
    const allowedLevels = activeFunction ? new Set([2, 3]) : new Set([2]);
    return renderedDoc.headings.filter(
      (h) => !h.isCallout && (h.level === 1 || allowedLevels.has(h.level))
    );
  }, [renderedDoc, activeFunction]);

  useEffect(() => {
    const contentEl = contentRef.current;
    if (!contentEl || !tocSections.length) {
      setActiveTocId('');
      return;
    }
    const selector = activeFunction ? 'h1, h2, h3' : 'h1, h2';
    const els = Array.from(contentEl.querySelectorAll(selector)).filter(
      (el) => !el.classList.contains('doc-callout-title')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveTocId(visible.target.id);
        }
      },
      { rootMargin: '-80px 0px -72% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [renderedDoc, activeFunction, tocSections.length]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatches = useMemo(() => {
    if (!trimmedQuery || !searchEntries.length) return [];
    return searchEntries
      .map((entry) => ({ entry, score: scoreResult(entry, trimmedQuery) }))
      .filter((r) => r.score < 99)
      .sort((a, b) => a.score - b.score || a.entry.name.localeCompare(b.entry.name))
      .slice(0, 14);
  }, [trimmedQuery, searchEntries]);

  useEffect(() => {
    if (!trimmedQuery || !searchEntries.length) return;
    if (!searchMatches.length) onAnnounce('No matching functions');
    else onAnnounce(`${searchMatches.length} result${searchMatches.length === 1 ? '' : 's'}`);
  }, [trimmedQuery, searchMatches.length, searchEntries.length, onAnnounce]);

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const links = Array.from(resultsRef.current?.querySelectorAll('.docs-search-result') || []) as HTMLAnchorElement[];
    if (event.key === 'Escape') {
      setSearchQuery('');
      searchInputRef.current?.blur();
      return;
    }
    if (event.key === 'Enter' && links.length) {
      event.preventDefault();
      links[0].click();
      return;
    }
    if (event.key === 'ArrowDown' && links.length) {
      event.preventDefault();
      links[0].focus();
    }
  };

  const handleResultsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = Array.from(resultsRef.current?.querySelectorAll('.docs-search-result') || []) as HTMLAnchorElement[];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      event.key === 'ArrowDown'
        ? Math.min(index + 1, links.length - 1)
        : index <= 0
          ? 0
          : index - 1;
    event.preventDefault();
    links[next]?.focus();
  };

  const pagerItems = useMemo(() => {
    const items: Array<{ url: string; label: string; title: string }> = [];
    if (activeFunction) {
      const idx = functions.findIndex((item) => item.name === activeFunction);
      if (idx > 0) {
        items.push({
          url: `/docs/?page=${encodeURIComponent(page)}&function=${encodeURIComponent(functions[idx - 1].name)}`,
          label: 'Previous function',
          title: `← ${functions[idx - 1].name}`,
        });
      } else {
        items.push({
          url: `/docs/?page=${encodeURIComponent(page)}`,
          label: 'Library overview',
          title: `← ${DOC_TITLES.get(page) || page}`,
        });
      }
      if (idx >= 0 && idx < functions.length - 1) {
        items.push({
          url: `/docs/?page=${encodeURIComponent(page)}&function=${encodeURIComponent(functions[idx + 1].name)}`,
          label: 'Next function',
          title: `${functions[idx + 1].name} →`,
        });
      }
    } else {
      const currentIdx = DOCS.findIndex(([slug]) => slug === page);
      if (currentIdx > 0) {
        items.push({
          url: `/docs/?page=${encodeURIComponent(DOCS[currentIdx - 1][0])}`,
          label: 'Previous',
          title: `← ${DOCS[currentIdx - 1][1]}`,
        });
      }
      if (currentIdx >= 0 && currentIdx < DOCS.length - 1) {
        items.push({
          url: `/docs/?page=${encodeURIComponent(DOCS[currentIdx + 1][0])}`,
          label: 'Next',
          title: `${DOCS[currentIdx + 1][1]} →`,
        });
      }
    }
    return items;
  }, [activeFunction, functions, page]);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigateHome('home');
  };

  const appStateClass =
    navState === 'navigating'
      ? 'is-navigating'
      : navState === 'done'
        ? 'is-done'
        : navState === 'resetting'
          ? 'is-resetting'
          : '';

  return (
    <div id="docs-app" className={appStateClass}>
      <div className="docs-progress" aria-hidden="true" />

      <header className="docs-header">
        <a className="docs-wordmark" href="/" aria-label="Project Mommy home" onClick={handleHomeClick}>
          Project Mommy
        </a>
        <div className="docs-header-title">Documentation</div>
        <button
          ref={menuButtonRef}
          className="docs-menu"
          type="button"
          aria-label={menuOpen ? 'Close documentation menu' : 'Open documentation menu'}
          aria-expanded={menuOpen}
          aria-controls="docs-sidebar"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className="docs-layout">
        <aside className={`docs-sidebar ${menuOpen ? 'is-open' : ''}`} id="docs-sidebar">
          <div className="docs-sidebar-top">
            <label className="docs-search-label" htmlFor="docs-search">
              Search docs
            </label>
            <div className="docs-search-shell">
              <span className="docs-search-icon" aria-hidden="true" />
              <input
                ref={searchInputRef}
                id="docs-search"
                className="docs-search"
                type="search"
                placeholder="Find anything..."
                autoComplete="off"
                spellCheck={false}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => void ensureSearchIndex()}
                onKeyDown={handleSearchKeyDown}
              />
              <button
                className="docs-search-clear"
                type="button"
                aria-label="Clear search"
                hidden={!trimmedQuery}
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
              />
            </div>

            <div
              ref={resultsRef}
              className="docs-search-results"
              hidden={!trimmedQuery}
              onKeyDown={handleResultsKeyDown}
            >
              {trimmedQuery && !searchEntries.length && (
                <div className="docs-search-state">Indexing functions…</div>
              )}
              {trimmedQuery && searchEntries.length > 0 && !searchMatches.length && (
                <div className="docs-search-state">No matching functions.</div>
              )}
              {searchMatches.map(({ entry }) => {
                const funcParam =
                  entry.kind === 'Function' ? `&function=${encodeURIComponent(entry.name)}` : '';
                const url = `/docs/?page=${encodeURIComponent(entry.page)}${funcParam}`;
                return (
                  <a
                    key={`${entry.page}-${entry.kind}-${entry.name}`}
                    className="docs-search-result"
                    href={url}
                    onClick={(e) => navigateDocUrl(url, e, menuOpen)}
                  >
                    <span className="docs-search-result-name">
                      {entry.kind === 'Function' ? <code>{entry.name}</code> : entry.name}
                    </span>
                    {entry.summary && (
                      <span className="docs-search-result-summary">
                        {renderInlineMarkdown(entry.summary, { page: entry.page })}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          <nav className="docs-nav" aria-label="Documentation" hidden={Boolean(trimmedQuery)}>
            {DOCS.map(([slug, title]) => {
              const libFuncs = libraryIndex.get(slug) || [];
              const isActiveLib = slug === page;
              const libUrl = `/docs/?page=${encodeURIComponent(slug)}`;

              return (
                <div
                  key={slug}
                  className={`docs-nav-library ${isActiveLib ? 'is-active is-expanded' : ''}`}
                  data-library={slug}
                >
                  <div className={`docs-nav-library-row ${isActiveLib && !activeFunction ? 'is-active' : ''}`}>
                    <a
                      className="docs-nav-link"
                      href={libUrl}
                      onClick={(e) => navigateDocUrl(libUrl, e, menuOpen)}
                    >
                      {title}
                    </a>
                    {libFuncs.length > 0 && <span className="docs-nav-toggle" aria-hidden="true" />}
                  </div>

                  {libFuncs.length > 0 && (
                    <div className="docs-nav-functions">
                      {libFuncs.map((item) => {
                        const fnUrl = `/docs/?page=${encodeURIComponent(slug)}&function=${encodeURIComponent(item.name)}`;
                        return (
                          <a
                            key={item.name}
                            className={`docs-nav-function ${
                              isActiveLib && item.name === activeFunction ? 'is-active' : ''
                            }`}
                            href={fnUrl}
                            onClick={(e) => navigateDocUrl(fnUrl, e, menuOpen)}
                          >
                            <code>{item.name}</code>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        <div
          className="docs-scrim"
          aria-hidden="true"
          onClick={() => {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }}
        />

        <article
          ref={contentRef}
          key={renderKey}
          className={`docs-content ${activeFunction ? 'is-function-page' : ''} ${
            renderedDoc ? 'is-entering' : ''
          }`}
          aria-busy={navState === 'navigating' ? 'true' : undefined}
        >
          {!source && !loadError && <div className="docs-loading">Loading reference…</div>}
          {loadError && (
            <>
              <h1>Document unavailable</h1>
              <p>The requested reference page could not be loaded.</p>
            </>
          )}
          {renderedDoc && (
            <>
              {activeFunction && (
                <nav className="docs-breadcrumb" aria-label="Breadcrumb">
                  <a
                    href={`/docs/?page=${encodeURIComponent(page)}`}
                    onClick={(e) =>
                      navigateDocUrl(`/docs/?page=${encodeURIComponent(page)}`, e)
                    }
                  >
                    {DOC_TITLES.get(page)}
                  </a>
                  <span>/</span>
                  <code>{activeFunction}</code>
                </nav>
              )}

              {renderedDoc.elements}

              {pagerItems.length > 0 && (
                <nav className="docs-pager" aria-label="Adjacent documentation">
                  {pagerItems.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      onClick={(e) => navigateDocUrl(item.url, e)}
                    >
                      <small>{item.label}</small>
                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>
              )}
            </>
          )}
        </article>

        <aside className="docs-toc" aria-label="On this page">
          <div className="docs-toc-title">On this page</div>
          <nav className="docs-toc-nav">
            {tocSections.length === 0 ? (
              <span className="docs-toc-empty">No sections</span>
            ) : (
              tocSections.map((sec) => (
                <a
                  key={sec.id}
                  className={`docs-toc-link level-${sec.level} ${
                    activeTocId === sec.id ? 'is-active' : ''
                  }`}
                  href={`#${sec.id}`}
                >
                  {sec.label}
                </a>
              ))
            )}
          </nav>
        </aside>
      </div>
    </div>
  );
}
