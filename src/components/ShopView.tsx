import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { SHOPS } from '../lib/constants';

interface ShopViewProps {
  focusOnMount: boolean;
  onBack: () => void;
}

export function ShopView({ focusOnMount, onBack }: ShopViewProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) {
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [focusOnMount]);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onBack();
  };

  return (
    <section className="downloads">
      <div className="download-content">
        <a className="mini-brand" href="/" aria-label="Project Mommy home" onClick={handleHomeClick}>
          Project Mommy
        </a>

        <h1 ref={titleRef} className="download-title" tabIndex={-1}>
          <span className="word" style={{ '--i': 0 } as CSSProperties}>
            Choose
          </span>{' '}
          <span className="word" style={{ '--i': 1 } as CSSProperties}>
            a
          </span>{' '}
          <span className="word" style={{ '--i': 2 } as CSSProperties}>
            reseller
          </span>
        </h1>

        <div className="download-options shop-options is-entering">
          {SHOPS.map((shop, index) => (
            <a
              key={shop.id}
              className="action-button"
              data-shop={shop.id}
              href={shop.url}
              style={{ '--i': index } as CSSProperties}
            >
              <span className={`button-icon shop-logo icon-${shop.side}`} aria-hidden="true">
                <img src={`/logos/${shop.file}`} alt="" width={64} height={64} decoding="async" />
              </span>
              <span className="shop-label">{shop.label}</span>
            </a>
          ))}
        </div>

        <button className="back" type="button" onClick={onBack}>
          Back
        </button>
      </div>
    </section>
  );
}
