import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import SeoHead from './seo/SeoHead';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { SERVICE_CONTENT } from './constants';
import { LANDING_PAGES } from './seo/landing';

const About = lazy(() => import('./pages/About'));
const GenericPage = lazy(() => import('./pages/GenericPage'));
const ServicesListing = lazy(() => import('./pages/ServicesListing'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const BookDetail = lazy(() => import('./pages/BookDetail'));
const BooksListing = lazy(() => import('./pages/BooksListing'));
const BlogsListing = lazy(() => import('./pages/BlogsListing'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const KeynotesListing = lazy(() => import('./pages/KeynotesListing'));
const MediaListing = lazy(() => import('./pages/MediaListing'));
const YoutubeVideos = lazy(() => import('./pages/YoutubeVideos'));
const AwardsListing = lazy(() => import('./pages/AwardsListing'));
const AcademicExperience = lazy(() => import('./pages/AcademicExperience'));
const Contact = lazy(() => import('./pages/Contact'));
const EssentialMarketEntry = lazy(() => import('./pages/EssentialMarketEntry'));
const GrowthAcceleration = lazy(() => import('./pages/GrowthAcceleration'));
const PremiumStrategicAdvisory = lazy(() => import('./pages/PremiumStrategicAdvisory'));
const EnterpriseAdvisory = lazy(() => import('./pages/EnterpriseAdvisory'));
const Solutions = lazy(() => import('./pages/Solutions'));
const Aria = lazy(() => import('./pages/Aria'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const EngagementsListing = lazy(() => import('./pages/EngagementsListing'));
const EngagementDetail = lazy(() => import('./pages/EngagementDetail'));
const ExecutionBrief = lazy(() => import('./pages/ExecutionBrief'));

// Old links used hash URLs (e.g. /#/about). Send them to the real path.
const HashRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith('#/')) navigate(h.slice(1), { replace: true });
  }, [navigate]);
  return null;
};

const NotFound: React.FC = () => (
  <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-32">
    <h1 className="text-4xl md:text-5xl font-bold mb-4">Page not found</h1>
    <p className="opacity-70 mb-8">The page you are looking for has moved or no longer exists.</p>
    <a href="/" className="px-6 py-3 rounded-full bg-brand text-white">Back to home</a>
  </section>
);

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <>
      <HashRedirect />
      <SeoHead />
      <ScrollToTop />
      <div className="font-sans text-brand bg-cream min-h-screen flex flex-col selection:bg-accent selection:text-brand-dark">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<div className="min-h-screen bg-cream" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Services Main Page */}
            <Route path="/services" element={<ServicesListing />} />

            {/* Keynotes */}
            <Route path="/keynotes" element={<KeynotesListing />} />

            {/* Advisory Package Routes */}
            <Route path="/services/essential-market-entry" element={<EssentialMarketEntry />} />
            <Route path="/services/growth-acceleration" element={<GrowthAcceleration />} />
            <Route path="/services/premium-strategic-advisory" element={<PremiumStrategicAdvisory />} />
            <Route path="/services/enterprise-advisory" element={<EnterpriseAdvisory />} />

            {/* Advisory Package Direct Aliases (as requested) */}
            <Route path="/essential-market-entry" element={<EssentialMarketEntry />} />
            <Route path="/growth-acceleration" element={<GrowthAcceleration />} />
            <Route path="/premium-strategic" element={<PremiumStrategicAdvisory />} />
            <Route path="/enterprise-advisory" element={<EnterpriseAdvisory />} />

            {/* Individual Service Routes - Legacy */}
            <Route path="/services/board-advisory" element={<ServiceDetail content={SERVICE_CONTENT['board-advisory']} />} />
            <Route path="/services/market-acceleration" element={<ServiceDetail content={SERVICE_CONTENT['market-acceleration']} />} />
            <Route path="/services/government-enterprise" element={<ServiceDetail content={SERVICE_CONTENT['government-enterprise']} />} />
            <Route path="/services/smart-cities" element={<ServiceDetail content={SERVICE_CONTENT['smart-cities']} />} />
            <Route path="/services/ai-advisory" element={<ServiceDetail content={SERVICE_CONTENT['ai-advisory']} />} />
            <Route path="/services/digital-transformation" element={<ServiceDetail content={SERVICE_CONTENT['digital-transformation']} />} />
            <Route path="/services/global-keynotes" element={<ServiceDetail content={SERVICE_CONTENT['global-keynotes']} />} />
            <Route path="/services/fundraising" element={<ServiceDetail content={SERVICE_CONTENT['fundraising']} />} />

            {/* NEW ROUTES Mapped to /pages/ format as requested */}
            <Route path="/pages/board-advisory-market-acceleration" element={<ServiceDetail content={SERVICE_CONTENT['board-advisory-market-acceleration']} />} />
            <Route path="/pages/smart-cities-strategic-advisory" element={<ServiceDetail content={SERVICE_CONTENT['smart-cities-strategic-advisory']} />} />
            <Route path="/pages/artificial-intelligence-advisory" element={<ServiceDetail content={SERVICE_CONTENT['artificial-intelligence-advisory']} />} />
            <Route path="/pages/keynotes-public-speaking" element={<ServiceDetail content={SERVICE_CONTENT['keynotes-public-speaking']} />} />
            <Route path="/pages/academic-advisory-accreditation" element={<ServiceDetail content={SERVICE_CONTENT['academic-advisory-accreditation']} />} />
            <Route path="/pages/fund-raising-services" element={<ServiceDetail content={SERVICE_CONTENT['fund-raising-services']} />} />
            <Route path="/pages/executive-training-coaching" element={<ServiceDetail content={SERVICE_CONTENT['executive-training-coaching']} />} />


            {/* Books Routes */}
            <Route path="/books" element={<BooksListing />} />
            <Route path="/books/:slug" element={<BookDetail NotFound={NotFound} />} />

            {/* Blogs Routes */}
            <Route path="/blogs" element={<BlogsListing />} />
            <Route path="/blogs/:slug" element={<BlogDetail NotFound={NotFound} />} />
            
            {/* Insights Aliases for Backward Compatibility */}
            <Route path="/insights" element={<BlogsListing />} />
            <Route path="/insights/:slug" element={<BlogDetail NotFound={NotFound} />} />

            {/* Media Route */}
            <Route path="/media" element={<MediaListing />} />

            {/* YouTube Videos Route */}
            <Route path="/youtube" element={<YoutubeVideos />} />
            <Route path="/videos" element={<YoutubeVideos />} />

            {/* Awards Route */}
            <Route path="/awards" element={<AwardsListing />} />

            {/* New Dedicated About Page */}
            <Route path="/about" element={<About />} />

            <Route path="/solutions" element={<Solutions />} />

            {/* New Academic & Education Pages */}
            <Route path="/academic-experience" element={<AcademicExperience />} />
            
            <Route path="/education" element={
              <GenericPage 
                title="Education & Qualifications" 
                subtitle="Doctoral research, executive certifications, and continuous learning."
                image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=75&w=1600&auto=format&fit=crop"
              />
            } />

            <Route path="/contact" element={<Contact />} />
            <Route path="/aria" element={<Aria />} />
            <Route path="/execution-brief" element={<ExecutionBrief />} />
            <Route path="/newsletter" element={<ExecutionBrief />} />
            {/* SEO landing pages: Board Advisory hub, markets and roles */}
            {LANDING_PAGES.map(p => (
              <React.Fragment key={p.path}><Route path={p.path} element={<LandingPage page={p} />} /></React.Fragment>
            ))}
            <Route path="/board-engagements" element={<EngagementsListing />} />
            <Route path="/board-engagements/:slug" element={<EngagementDetail NotFound={NotFound} />} />

            <Route path="*" element={<NotFound />} />

          </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;