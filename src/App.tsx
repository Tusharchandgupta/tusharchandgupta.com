import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

import { ResourcesPage } from './pages/ResourcesPage';

// Pages
import { HomePage } from './pages/HomePage';
import { VirtualLabPage } from './pages/VirtualLabPage';
import { ToolsDirectoryPage } from './pages/ToolsDirectoryPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { HardwareWikiPage } from './pages/HardwareWikiPage';
import { WikiDetailPage } from './pages/WikiDetailPage';
import { PcbDesignPage } from './pages/PcbDesignPage';
import { DirectoriesPage } from './pages/DirectoriesPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { BooksPage } from './pages/BooksPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Admin
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

// Scroll to top upon route change
const ScrollToTop: React.FC = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = React.useRef('');
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (samePage && pathname === '/projects') return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
};

// Manual ad placement. Only mounted by the two public blog routes.
const BlogAd: React.FC = () => {
  const slot = React.useRef<HTMLModElement>(null);
  useEffect(() => {
    const element = slot.current;
    if (!element) return;
    const frame = requestAnimationFrame(() => {
      if (!element.isConnected || !element.offsetWidth || element.hasAttribute('data-adsbygoogle-status')) return;
      if (!document.getElementById('blog-adsense')) {
        const script = document.createElement('script');
        script.id = 'blog-adsense';
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2235295153583647';
        script.onerror = () => script.remove();
        document.head.appendChild(script);
      }
      const host = window as Window & { adsbygoogle?: object[] };
      try {
        (host.adsbygoogle ||= []).push({});
      } catch {
        // Leave the page usable if ads are blocked or unavailable.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', width: '94%' }}>
      <ins ref={slot} className="adsbygoogle" style={{ display: 'block' }}
        data-ad-client="ca-pub-2235295153583647" data-ad-slot="8630670493"
        data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
};

// Layout Wrapper
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdmin && <Navbar />}
      <main className="flex-1">
        {children}
        {/^\/blog(?:\/[^/]+)?\/?$/.test(pathname) && <BlogAd key={pathname} />}
      </main>
      {!isAdmin && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout>
        <Routes>
          {/* Public Platform Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/virtual-lab" element={<VirtualLabPage />} />
          <Route path="/tools" element={<ToolsDirectoryPage />} />
          <Route path="/tools/:slug" element={<ToolDetailPage />} />
          <Route path="/wiki" element={<HardwareWikiPage />} />
          <Route path="/wiki/:slug" element={<WikiDetailPage />} />
          <Route path="/pcb-design" element={<PcbDesignPage />} />
          <Route path="/directories" element={<DirectoriesPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppLayout>
    </Router>
  );
};

export default App;
