import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { Cursor } from './Cursor';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { Preloader } from './Preloader';
import { Providers } from './Providers';
import { ScrollProgress } from './ScrollProgress';
import { useSmoothScroll } from './SmoothScroll';

/** On route change: jump to the URL hash (e.g. "/#projects") or back to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // wait for the new route to paint before scrolling to the section
    const frame = requestAnimationFrame(() => {
      scrollTo(id);
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [pathname, hash, scrollTo]);

  return null;
}

export function PortfolioLayout() {
  return (
    <Providers>
      <Preloader />
      <ScrollProgress />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <Cursor />
    </Providers>
  );
}
