import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { ButtonIcon } from './SvgIcon';

// Change this link if you want the button to go somewhere else
const GITHUB_URL = 'https://discord.com/channels/1574009004613443754/1574040477056110622';

interface DownloadsViewProps {
  focusOnMount: boolean;
  onBack: () => void;
  onAnnounce: (msg: string) => void;
}

export function DownloadsView({ focusOnMount, onBack, onAnnounce }: DownloadsViewProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) {
      titleRef.current?.focus({ preventScroll: true });
    }
  }, [focusOnMount]);

  useEffect(() => {
    onAnnounce('Download options. 1 of 1 available.');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            Download
          </span>{' '}
          <span className="word" style={{ '--i': 1 } as CSSProperties}>
            options
          </span>
        </h1>

        <div className="download-options is-entering">
          <a
            className="action-button"
            style={{ '--i': 0 } as CSSProperties}
            href={GITHUB_URL}
          >
            <ButtonIcon name="link" side="left" />
            GitHub
          </a>
        </div>

        <button className="back" type="button" onClick={onBack}>
          Back
        </button>
      </div>
    </section>
  );
}
