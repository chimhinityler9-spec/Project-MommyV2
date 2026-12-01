import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { AD_OPTIONS } from '../lib/constants';
import { fetchAdLinks, getCachedAdLinks, type AdLinksConfig } from '../lib/helpers';
import { ButtonIcon } from './SvgIcon';

interface DownloadsViewProps {
  focusOnMount: boolean;
  onBack: () => void;
  onAnnounce: (msg: string) => void;
}

export function DownloadsView({ focusOnMount, onBack, onAnnounce }: DownloadsViewProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cached = getCachedAdLinks();
  const [config, setConfig] = useState<AdLinksConfig | null>(cached);
  const [loading, setLoading] = useState(!cached);
  const [waiting, setWaiting] = useState(false);
  const [settled, setSettled] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const announceCount = (cfg: AdLinksConfig) => {
    const available = AD_OPTIONS.filter(
      (opt) => cfg[opt.id]?.enabled && /^https?:\/\/.+/.test(cfg[opt.id]?.url || '')
    ).length;
    onAnnounce(`Download options. ${available} of ${AD_OPTIONS.length} available.`);
  };

  useEffect(() => {
    if (focusOnMount) {
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [focusOnMount]);

  useEffect(() => {
    const initial = getCachedAdLinks();
    if (initial) {
      setConfig(initial);
      setLoading(false);
      setError(false);
      announceCount(initial);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(false);
    setWaiting(false);
    setSettled(false);
    onAnnounce('Loading download options');

    const started = performance.now();
    let isWaiting = false;
    const slowTimer = window.setTimeout(() => {
      if (!cancelled) {
        isWaiting = true;
        setWaiting(true);
      }
    }, 160);

    fetchAdLinks().then((result) => {
      window.clearTimeout(slowTimer);
      if (cancelled) return;
      const shouldSettle = isWaiting || performance.now() - started >= 140;
      setWaiting(false);
      setLoading(false);
      if (shouldSettle) setSettled(true);

      if (result) {
        setConfig(result);
        setError(false);
        announceCount(result);
      } else {
        setConfig({});
        setError(true);
        onAnnounce('Couldn’t load download options');
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(slowTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onBack();
  };

  const optionsClass = [
    'download-options',
    !settled ? 'is-entering' : 'is-settled',
    loading && waiting ? 'is-waiting' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className="downloads">
      <div className="download-content">
        <a className="mini-brand" href="/" aria-label="Project Mommy home" onClick={handleHomeClick}>
          Project Mommy
        </a>

        <h1 ref={titleRef} className="download-title" tabIndex={-1}>
          <span className="word" style={{ '--i': 0 } as CSSProperties}>
            Download
          </span>{' '}
          <span className="word" style={{ '--i': 1 } as CSSProperties}>
            options
          </span>
        </h1>

        <div className={optionsClass} aria-busy={loading ? 'true' : 'false'}>
          {AD_OPTIONS.map((option, index) => {
            if (loading) {
              return (
                <span
                  key={option.id}
                  style={{ '--i': index } as CSSProperties}
                  className="action-button is-loading"
                  aria-hidden="true"
                  aria-disabled="true"
                >
                  <ButtonIcon name={option.icon} side={option.side} />
                  {option.label}
                </span>
              );
            }

            const link = config?.[option.id];
            const valid = Boolean(link?.enabled && /^https?:\/\/.+/.test(link.url || ''));

            if (valid && link) {
              return (
                <a
                  key={option.id}
                  style={{ '--i': index } as CSSProperties}
                  className="action-button"
                  href={link.url}
                >
                  <ButtonIcon name={option.icon} side={option.side} />
                  {option.label}
                </a>
              );
            }

            return (
              <span
                key={option.id}
                style={{ '--i': index } as CSSProperties}
                className="action-button"
                role="link"
                aria-disabled="true"
                title="Unavailable right now"
              >
                <ButtonIcon name={option.icon} side={option.side} />
                {option.label}
              </span>
            );
          })}
        </div>

        {error && (
          <p className="download-note">
            Couldn’t load download options.{' '}
            <button
              className="back retry"
              type="button"
              onClick={() => {
                setAttempt((a) => a + 1);
                titleRef.current?.focus({ preventScroll: true });
              }}
            >
              Retry
            </button>
          </p>
        )}

        <button className="back" type="button" onClick={onBack}>
          Back
        </button>
      </div>
    </section>
  );
}
