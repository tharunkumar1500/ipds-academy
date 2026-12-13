import { useState, useEffect } from 'react';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import Navbar from './components/Navbar';
import About from './pages/About';
import Academics from './pages/Academics';
import Contact from './pages/Contact';
import DigitalLearning from './pages/DigitalLearning';
import Home from './pages/Home';
import Initiatives from './pages/Initiatives';
import Partnerships from './pages/Partnerships';
import Programmes from './pages/Programmes';
import Research from './pages/Research';
import SkillDevelopment from './pages/SkillDevelopment';
import type { NavigateOptions, PageId } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'academics',
  'programmes',
  'digital-learning',
  'research',
  'skill-development',
  'initiatives',
  'partnerships',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [enquiryType, setEnquiryType] = useState<string | undefined>(undefined);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, options?: NavigateOptions) => {
    setEnquiryType(options?.enquiryType);
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'academics':
        return <Academics onNavigate={handleNavigate} />;
      case 'programmes':
        return <Programmes onNavigate={handleNavigate} />;
      case 'digital-learning':
        return <DigitalLearning onNavigate={handleNavigate} />;
      case 'research':
        return <Research onNavigate={handleNavigate} />;
      case 'skill-development':
        return <SkillDevelopment onNavigate={handleNavigate} />;
      case 'initiatives':
        return <Initiatives onNavigate={handleNavigate} />;
      case 'partnerships':
        return <Partnerships onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact defaultEnquiryType={enquiryType} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1 pt-20">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} onOpenLegal={setLegalDoc} />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
