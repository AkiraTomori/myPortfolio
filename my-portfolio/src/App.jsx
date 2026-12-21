import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ThemeProvider from './theme/ThemeProvider';
import { useTheme } from './theme/themeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OceanAmbience from './components/OceanAmbience';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const Shell = () => {
  const { pathname } = useLocation();
  const { theme } = useTheme();

  // The router keeps the scroll position between pages; start each page from the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {theme === 'ocean' && <OceanAmbience />}
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-[1] mx-auto w-full max-w-[1160px] flex-1 px-5 pt-12 pb-24 outline-none md:px-8 md:pt-20 md:pb-32">
        {/* Re-keyed per route so each page plays the enter transition. */}
        <div key={pathname} className="page-enter">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const App = () => (
  <ThemeProvider>
    <Router>
      <Shell />
    </Router>
  </ThemeProvider>
);

export default App;
