import { StorageService } from './services/storageService';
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

const origin = 'https://tusharchandgupta.com';
const lab = 'https://research.tusharchandgupta.com';

function Research() {
  const [seconds, setSeconds] = React.useState(2);
  const average = (120 * seconds + 45 + 0.08 * (57 - seconds)) / 60;
  useEffect(() => {
    document.title = 'Electronics Research Notes | Tushar Chand Gupta';
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', lab + '/');
    document.querySelector('meta[name="description"]')?.setAttribute('content','Explore an interactive sensor power budget, RFID session tests and battery monitoring research plans by Tushar Chand Gupta.');
  }, []);
  return <main className="bg-slate-50 text-slate-900 min-h-screen" style={{fontFamily:'Inter, sans-serif'}}>
    <header className="bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <nav className="flex flex-wrap gap-5 items-center py-6 text-sm border-b border-slate-700">
          <a href={origin} className="font-bold mr-auto">TCG <span className="text-emerald-300">/ Research</span></a>
          <a href="#studies">Studies</a><a href={origin+'/blog'}>Blog</a><a href={origin+'/contact'}>Contact</a>
        </nav>
        <div className="grid md:grid-cols-2 gap-10 py-14 items-center">
          <div><p className="text-emerald-300 font-mono text-xs uppercase tracking-widest">Tushar Chand Gupta · ECE</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight my-5">Electronics<br/>research notes</h1>
            <p className="text-slate-300 leading-relaxed max-w-md">Explore how a sensor spends its energy, how charging sessions can fail and what a battery monitor can tell us. These are working models and proposed experiments.</p>
          </div>
          <section className="rounded-3xl p-6 md:p-8 border border-slate-700 bg-slate-900">
            <h2 className="font-bold text-xl">Sensor runtime estimator</h2>
            <p className="text-sm text-slate-300 mt-2">Adjust the radio time in a 60-second cycle.</p>
            <div className="grid grid-cols-2 my-6 gap-3">
              <div><strong className="text-3xl text-emerald-300">{(1800/average/24).toFixed(1)}</strong><p className="text-sm">days of runtime</p></div>
              <div><strong className="text-3xl">{average.toFixed(2)}</strong><p className="text-sm">mA average</p></div>
            </div>
            <label className="text-sm">Radio active · {seconds.toFixed(1)} s
              <input className="w-full mt-3 accent-emerald-400" type="range" min="0.5" max="15" step="0.5" value={seconds} onChange={e=>setSeconds(Number(e.target.value))}/>
            </label>
            <p className="text-xs text-slate-300 leading-relaxed mt-4">Model inputs include 1,800 mAh usable capacity, 120 mA while transmitting, 15 mA for 3 seconds of sensing and 0.08 mA during sleep. Real runtime varies with retries and temperature.</p>
          </section>
        </div>
      </div>
    </header>
    <section id="studies" className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="font-bold text-3xl tracking-tight mb-6">Study notebook</h2>
      <div className="grid md:grid-cols-3 gap-5">{[
        ['01 / Model','Energy monitoring','How much does an incomplete log change an energy estimate?','Compare a constant 10 W reference over 30 minutes with the same trace after removing every fifth sample. Compare the integrated result with 5 Wh and report time coverage.','calculate-watt-hours-sampled-power'],
        ['02 / Test plan','RFID charging sessions','Can a repeated card read accidentally close a session?','Use a simulated charger. Replay a single tap, a held card, two distinct taps and a reconnect. Count duplicate transitions against a timestamped event log.','button-debounce-state-machine'],
        ['03 / Proposal','Battery sensing','How much apparent cell imbalance comes from channel error?','Feed identical simulated readings into every measurement channel. Add a known offset to one channel and compare estimated spread before and after correction.','esp32-adc-voltage-calibration']
      ].map(([id,title,q,method,slug])=><article key={id} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col">
        <span className="text-xs text-emerald-700 font-mono uppercase">{id}</span><h3 className="text-xl font-bold my-4">{title}</h3><p className="font-medium">{q}</p><p className="text-sm text-slate-600 leading-relaxed my-4">{method}</p>
        <a className="mt-auto text-emerald-700 font-semibold text-sm" href={origin+'/blog/'+slug}>Read the related guide →</a>
      </article>)}</div>
      <footer className="flex gap-6 flex-wrap mt-10 pt-6 border-t text-sm"><a href={origin}>Portfolio</a><a href={origin+'/blog/sensor-node-battery-life-duty-cycle'}>Runtime calculation</a><a href={origin+'/privacy'}>Privacy</a></footer>
    </section>
  </main>;
}

function Privacy() {
  return <article className="max-w-3xl mx-auto px-6 py-16 text-slate-800 space-y-5 leading-relaxed">
    <h1 className="text-4xl font-bold">Privacy and cookies</h1>
    <p>Updated 16 December 2026 · Tushar Chand Gupta</p>
    <p>This notice covers this portfolio, its electronics blog and the research subdomain. The hosting provider, Cloudflare, processes connection details such as IP addresses, browser information and requested pages to deliver and protect the site.</p>
    <h2 className="text-xl font-bold">Storage and messages</h2>
    <p>This site uses browser storage for content, preferences and some form entries. Clear site data in your browser to remove local copies. Avoid entering sensitive information on a shared device. If you send an email, your address and message are available to the recipient so they can reply.</p>
    <h2 className="text-xl font-bold">Advertising and measurement</h2>
    <p>Blog pages use Google AdSense. Google and other advertising partners may use cookies, IP addresses, web beacons and similar identifiers to measure ads, limit repetition and serve ads based on visits to this and other websites. Where enabled, analytics services may process device details, pages visited and referral information to understand site usage.</p>
    <p>Learn about <a className="underline" href="https://policies.google.com/technologies/partner-sites">Google’s use of partner site data</a>. You can manage personalised ads in <a className="underline" href="https://myadcenter.google.com/">My Ad Center</a>, review other providers at <a className="underline" href="https://optout.aboutads.info/">AdChoices</a> and restrict cookies in your browser.</p>
    <h2 className="text-xl font-bold">Questions or corrections</h2>
    <a className="underline break-all" href="mailto:tusharchandgupta15@gmail.com">tusharchandgupta15@gmail.com</a>
  </article>;
}

// Layout Wrapper
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const slug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
  const article = slug ? StorageService.getArticleBySlug(slug) : undefined;
  const isBlog = pathname.replace(/\/$/, '') === '/blog';
  useEffect(() => {
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', origin + pathname);
    const title = article?.title || (isBlog ? 'Electronics Engineering Technical Blog' : pathname === '/privacy' ? 'Privacy and cookies' : '');
    if (title) document.title = title + ' | Tushar Chand Gupta';
    const ld = document.getElementById('guide-schema');
    if (ld && !ld.textContent?.includes(origin + pathname + '"')) ld.remove();
  }, [pathname, article?.title, isBlog]);
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdmin && <Navbar />}
      <main className="flex-1">
        {children}
        {(isBlog || article?.status === "published") && <BlogAd key={pathname} />}
      </main>
      {!isAdmin && <nav aria-label="More links" className="flex flex-wrap justify-center gap-6 bg-slate-950 text-slate-200 py-5 text-sm"><a href="/blog">Blog</a><a href={lab}>Research ↗</a><a href="/privacy">Privacy &amp; cookies</a><a href="/contact">Contact</a></nav>}
      {!isAdmin && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  if (typeof window !== "undefined" && window.location.hostname === "research.tusharchandgupta.com") return <Research />;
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
          <Route path="/privacy" element={<Privacy />} />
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
