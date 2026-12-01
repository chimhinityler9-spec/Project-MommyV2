import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { KEY_URL, POLICY_LABELS, TAGLINE } from '../lib/constants';
import { fetchAdLinks, preloadShopLogos, type AppRoute } from '../lib/helpers';
import { ButtonIcon, SvgIcon } from './SvgIcon';

interface HomeViewProps {
  isIntro: boolean;
  returnFrom: string;
  onNavigate: (route: AppRoute) => void;
}

export function HomeView({ isIntro, returnFrom, onNavigate }: HomeViewProps) {
  const downloadBtnRef = useRef<HTMLButtonElement>(null);
  const shopLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (returnFrom === 'shop') {
      shopLinkRef.current?.focus({ preventScroll: true });
    } else if (returnFrom) {
      downloadBtnRef.current?.focus({ preventScroll: true });
    }

    if (isIntro && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => {
        void fetchAdLinks();
      }, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
  }, [isIntro, returnFrom]);

  const handleLinkClick = (route: AppRoute) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section className={`home ${isIntro ? 'is-intro' : 'is-return'}`}>
      <h1 className="brand">
        <span className="logo">Project Mommy</span>
      </h1>

      <div className="actions">
        <p className="tagline" style={{ '--i': 0 } as CSSProperties}>
          {TAGLINE}
        </p>

        <div className="action-row" style={{ '--i': 1 } as CSSProperties}>
          <a className="action-button" href={KEY_URL}>
            <ButtonIcon name="key" side="left" />
            Get a key
          </a>
          <button
            ref={downloadBtnRef}
            className="action-button"
            type="button"
            data-action="downloads"
            onClick={() => onNavigate('downloads')}
            onPointerEnter={() => void fetchAdLinks()}
            onFocus={() => void fetchAdLinks()}
            onTouchStart={() => void fetchAdLinks()}
          >
            <ButtonIcon name="download" side="right" />
            Download
          </button>
        </div>

        <nav className="socials" style={{ '--i': 2 } as CSSProperties} aria-label="Community and docs">
          <span className="social-glide" aria-hidden="true" />
          <a
            className="social-link"
            data-brand="youtube"
            href="https://www.youtube.com/@projectmommyofc"
            aria-label="YouTube"
          >
            <SvgIcon name="youtube" />
          </a>
          <a
            className="social-link"
            data-brand="discord"
            href="https://discord.gg/aQqpScR5e"
            aria-label="Discord"
          >
            <SvgIcon name="discord" />
          </a>
          <a
            ref={shopLinkRef}
            className="social-link"
            data-brand="shop"
            href="/shop/"
            aria-label="Shop"
            onClick={handleLinkClick('shop')}
            onPointerEnter={preloadShopLogos}
            onFocus={preloadShopLogos}
            onTouchStart={preloadShopLogos}
          >
            <SvgIcon name="bag" />
          </a>
          <a
            className="social-link"
            data-brand="docs"
            href="/docs/"
            aria-label="Docs"
            onClick={handleLinkClick('docs')}
          >
            <SvgIcon name="book" />
          </a>
        </nav>
      </div>

      <footer className="footer" style={{ '--i': 3 } as CSSProperties}>
        <nav className="legal-links" aria-label="Policies">
          {POLICY_LABELS.map(([route, label]) => (
            <a key={route} href={`/${route}/`} onClick={handleLinkClick(route)}>
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
