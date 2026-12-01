import { useCallback, useEffect, useRef, useState } from 'react';
import { DocsView } from './components/DocsView';
import { DownloadsView } from './components/DownloadsView';
import { HomeView } from './components/HomeView';
import { LegalView } from './components/LegalView';
import { ShopView } from './components/ShopView';
import { POLICY_TITLES } from './lib/constants';
import { isPolicySlug, resolveRouteFromLocation, type AppRoute } from './lib/helpers';
import { mountTopography } from './lib/topography';

export default function App() {
  const initialRoute = resolveRouteFromLocation();
  const [route, setRoute] = useState<AppRoute>(initialRoute);
  const [leaving, setLeaving] = useState(false);
  const [settling, setSettling] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(
    initialRoute === 'downloads' || initialRoute === 'shop'
  );
  const [returnFrom, setReturnFrom] = useState('');
  const [focusSubpage, setFocusSubpage] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const routeRef = useRef<AppRoute>(route);
  const leavingRef = useRef(false);
  const announceTimerRef = useRef(0);
  const leaveTimerRef = useRef(0);
  const settleTimerRef = useRef(0);

  routeRef.current = route;

  const isQuietTopography = route === 'docs' || isPolicySlug(route);
  const topographyVariant = isQuietTopography ? 'docs' : 'home';

  const announce = useCallback((message: string) => {
    window.clearTimeout(announceTimerRef.current);
    setAnnouncement('');
    announceTimerRef.current = window.setTimeout(() => {
      setAnnouncement(message);
    }, 60);
  }, []);

  // Mount persistent topography canvas per variant ('home' stays continuous across home/downloads/shop)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return mountTopography(canvas, topographyVariant);
  }, [topographyVariant]);

  // Body class for docs scrollbar & base styling
  useEffect(() => {
    document.body.classList.toggle('docs-body', route === 'docs');
    return () => {
      document.body.classList.remove('docs-body');
    };
  }, [route]);

  // Document title for non-docs views (DocsView manages its own detailed title)
  useEffect(() => {
    if (route === 'home') document.title = 'Project Mommy';
    else if (route === 'downloads') document.title = 'Download · Project Mommy';
    else if (route === 'shop') document.title = 'Shop · Project Mommy';
    else if (isPolicySlug(route)) document.title = `${POLICY_TITLES[route]} · Project Mommy`;
  }, [route]);

  // Clean up /index.html if present
  useEffect(() => {
    if (window.location.pathname.endsWith('/index.html')) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname.slice(0, -'index.html'.length)}${window.location.search}${window.location.hash}`
      );
    }
  }, []);

  const hideTipNow = useRef<() => void>(() => {});

  const performSwap = useCallback((nextRoute: AppRoute, fromRoute: AppRoute, shouldFocusSub: boolean) => {
    hideTipNow.current();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSimpleSwap =
      (nextRoute === 'home' || nextRoute === 'downloads' || nextRoute === 'shop') &&
      (fromRoute === 'home' || fromRoute === 'downloads' || fromRoute === 'shop');

    const applyRoute = () => {
      if (fromRoute === 'home') setIntroPlayed(true);
      if (nextRoute === 'home' && (fromRoute === 'downloads' || fromRoute === 'shop')) {
        setReturnFrom(fromRoute);
      } else {
        setReturnFrom('');
      }
      setFocusSubpage(shouldFocusSub);
      setRoute(nextRoute);
      setSettling(true);
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => setSettling(false), 350);
    };

    if (!isSimpleSwap || reduced) {
      applyRoute();
      return;
    }

    leavingRef.current = true;
    setLeaving(true);
    window.clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = window.setTimeout(() => {
      leavingRef.current = false;
      setLeaving(false);
      applyRoute();
    }, 120);
  }, []);

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      const current = routeRef.current;
      if (leavingRef.current || current === nextRoute) return;
      const targetUrl = nextRoute === 'home' ? '/' : `/${nextRoute}/`;
      window.history.pushState({ from: current }, '', targetUrl);
      performSwap(nextRoute, current, nextRoute === 'downloads' || nextRoute === 'shop');
    },
    [performSwap]
  );

  const goBack = useCallback(() => {
    const current = routeRef.current;
    if (leavingRef.current || (current !== 'downloads' && current !== 'shop')) return;
    if ((window.history.state as { from?: string } | null)?.from === 'home') {
      window.history.back();
    } else {
      navigate('home');
    }
  }, [navigate]);

  // Listen to browser Back/Forward
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromLocation();
      const current = routeRef.current;
      if (next === current) return;
      performSwap(next, current, next === 'downloads' || next === 'shop');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [performSwap]);

  // Pointer spotlight + social glide + warm tooltip
  useEffect(() => {
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerMedia = window.matchMedia('(hover: hover) and (pointer: fine)');

    let spotFrame = 0;
    let spotEvent: PointerEvent | null = null;
    let tipFor: Element | null = null;
    let tipTimer = 0;
    let warmUntil = 0;

    const showTip = (link: Element, instant = false) => {
      const tip = tipRef.current;
      if (!tip) return;
      window.clearTimeout(tipTimer);

      const open = () => {
        const rect = link.getBoundingClientRect();
        const pillEl = link.closest('.socials');
        const pill = pillEl?.getBoundingClientRect() || rect;
        const rise = pillEl
          ? parseFloat((getComputedStyle(pillEl).translate || '').split(' ')[1]) || 0
          : 0;
        const warm = tip.classList.contains('is-open');
        tip.textContent = link.getAttribute('aria-label') || '';
        tip.classList.toggle('is-gliding', warm && !reducedMedia.matches);
        if (!warm) tip.style.transition = 'none';
        tip.style.setProperty('--tip-x', `${Math.round(rect.left + rect.width / 2)}px`);
        tip.style.setProperty('--tip-y', `${Math.round(pill.bottom - rise + 8)}px`);
        if (!warm) {
          void tip.offsetWidth;
          tip.style.transition = '';
        }
        tip.classList.add('is-open');
        tipFor = link;
      };

      if (instant || performance.now() < warmUntil || tip.classList.contains('is-open')) {
        open();
      } else {
        tipTimer = window.setTimeout(open, 380);
      }
    };

    const hideTip = (grace = 0) => {
      const tip = tipRef.current;
      window.clearTimeout(tipTimer);
      if (!tip || !tip.classList.contains('is-open')) {
        tipFor = null;
        return;
      }
      tipTimer = window.setTimeout(() => {
        tip.classList.remove('is-open', 'is-gliding');
        warmUntil = performance.now() + 300;
        tipFor = null;
      }, grace);
    };

    hideTipNow.current = () => hideTip(0);

    const moveGlide = (link: HTMLElement) => {
      const pill = link.closest('.socials');
      const glide = pill?.querySelector('.social-glide') as HTMLElement | null;
      if (!pill || !glide) return;
      const index = Array.from(pill.querySelectorAll('.social-link')).indexOf(link);
      const hidden = !pill.classList.contains('is-gliding');
      glide.style.transitionDuration = hidden ? '0ms, 160ms' : '';
      glide.dataset.brand = link.dataset.brand || '';
      glide.style.transform = `translateX(${index * 60 + 4}px)`;
      pill.classList.add('is-gliding');
    };

    const endGlide = (pill: Element | null) => {
      pill?.classList.remove('is-gliding');
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      spotEvent = event;
      if (spotFrame) return;
      spotFrame = requestAnimationFrame(() => {
        spotFrame = 0;
        const ev = spotEvent;
        if (!ev) return;
        const button = (ev.target as HTMLElement | null)?.closest?.(
          '.action-button:not([aria-disabled])'
        ) as HTMLElement | null;
        if (!button) return;
        const rect = button.getBoundingClientRect();
        button.style.setProperty('--spot-x', `${ev.clientX - rect.left}px`);
        button.style.setProperty('--spot-y', `${ev.clientY - rect.top}px`);
      });
    };

    const onPointerOver = (event: PointerEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.('.social-link') as HTMLElement | null;
      if (!link) return;
      moveGlide(link);
      if (finePointerMedia.matches) showTip(link);
    };

    const onPointerOut = (event: PointerEvent) => {
      const pill = (event.target as HTMLElement | null)?.closest?.('.socials');
      if (!pill || pill.contains(event.relatedTarget as Node | null)) return;
      endGlide(pill);
      hideTip(80);
    };

    const onFocusIn = (event: FocusEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.('.social-link') as HTMLElement | null;
      if (!link) {
        if (tipFor) hideTip();
        return;
      }
      try {
        if (!link.matches(':focus-visible')) return;
      } catch {
        /* older browsers */
      }
      moveGlide(link);
      showTip(link, true);
    };

    const onFocusOut = (event: FocusEvent) => {
      const pill = (event.target as HTMLElement | null)?.closest?.('.socials');
      if (pill && !pill.contains(event.relatedTarget as Node | null)) {
        endGlide(pill);
        hideTip();
      }
    };

    const onGlobalHide = () => hideTip();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (tipFor) {
        hideTip();
        return;
      }
      if (routeRef.current === 'downloads' || routeRef.current === 'shop') {
        goBack();
      }
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onGlobalHide, { passive: true });
    window.addEventListener('resize', onGlobalHide, { passive: true });
    window.addEventListener('blur', onGlobalHide, { passive: true });

    return () => {
      cancelAnimationFrame(spotFrame);
      window.clearTimeout(tipTimer);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onGlobalHide);
      window.removeEventListener('resize', onGlobalHide);
      window.removeEventListener('blur', onGlobalHide);
    };
  }, [goBack]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className={route === 'docs' ? 'docs-topography' : 'site-topography'}
        aria-hidden="true"
      />

      {route === 'docs' ? (
        <DocsView onNavigateHome={navigate} onAnnounce={announce} />
      ) : (
        <main id="app">
          <section
            className={[
              'screen',
              isPolicySlug(route) ? 'legal-screen' : '',
              leaving ? 'is-leaving' : '',
              settling ? 'is-settling' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {route === 'home' && (
              <HomeView
                isIntro={!introPlayed}
                returnFrom={returnFrom}
                onNavigate={navigate}
              />
            )}
            {route === 'downloads' && (
              <DownloadsView
                focusOnMount={focusSubpage}
                onBack={goBack}
                onAnnounce={announce}
              />
            )}
            {route === 'shop' && (
              <ShopView focusOnMount={focusSubpage} onBack={goBack} />
            )}
            {isPolicySlug(route) && (
              <LegalView route={route} onNavigate={navigate} />
            )}
          </section>
        </main>
      )}

      <span ref={tipRef} className="tip" aria-hidden="true" />
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </>
  );
}
