import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import IHadir from './pages/IHadir';
import Nutrition from './pages/Nutrition';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// AssessHub Imports
import AssessHubLayout from './components/assesshub/AssessHubLayout';
import AssessHubHome from './pages/assesshub/Home';
import AssessHubAbout from './pages/assesshub/About';
import AssessHubFeatures from './pages/assesshub/Features';
import AssessHubFaq from './pages/assesshub/Faq';
import AssessHubContact from './pages/assesshub/Contact';

// Sofea Beauty Salon Imports
import SofeaLayout from './components/sofea/SofeaLayout';
import SofeaHome from './pages/sofea/Home';
import SofeaAbout from './pages/sofea/About';
import SofeaServices from './pages/sofea/Services';
import SofeaContact from './pages/sofea/Contact';
import SofeaFaq from './pages/sofea/Faq';
import SofeaDesignTemplate from './pages/sofea/DesignTemplate';

// Luxury Fashion Store Imports
import LuxuryLayout from './components/luxury/LuxuryLayout';
import LuxuryHome from './pages/luxury/Home';
import LuxuryCollections from './pages/luxury/Collections';
import LuxuryBrand from './pages/luxury/Brand';
import LuxuryContact from './pages/luxury/Contact';

// Template Standard Imports
import TemplateStandardLayout from './components/template/TemplateStandardLayout';
import TemplateStdHome from './pages/templateStandard/Home';
import TemplateStdAbout from './pages/templateStandard/About';
import TemplateStdServices from './pages/templateStandard/Services';
import TemplateStdFaq from './pages/templateStandard/Faq';
import TemplateStdContact from './pages/templateStandard/Contact';

import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Existing Routes with Original Layout */}
        <Route path="/" element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
              <IHadir />
            </main>
            <Footer />
          </div>
        } />
        <Route path="/ihadir" element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
              <IHadir />
            </main>
            <Footer />
          </div>
        } />
        {/* AssessHub Multi-Page Routes */}
        <Route path="/assesshub" element={<AssessHubLayout><AssessHubHome /></AssessHubLayout>} />
        <Route path="/assesshub/about" element={<AssessHubLayout><AssessHubAbout /></AssessHubLayout>} />
        <Route path="/assesshub/features" element={<AssessHubLayout><AssessHubFeatures /></AssessHubLayout>} />
        <Route path="/assesshub/faq" element={<AssessHubLayout><AssessHubFaq /></AssessHubLayout>} />
        <Route path="/assesshub/contact" element={<AssessHubLayout><AssessHubContact /></AssessHubLayout>} />
        <Route path="/nutrition" element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="grow">
              <Nutrition />
            </main>
            <Footer />
          </div>
        } />

        {/* Sofea Beauty Salon Routes */}
        <Route path="/sofea" element={<SofeaLayout><SofeaHome /></SofeaLayout>} />
        <Route path="/sofea/about" element={<SofeaLayout><SofeaAbout /></SofeaLayout>} />
        <Route path="/sofea/services" element={<SofeaLayout><SofeaServices /></SofeaLayout>} />
        <Route path="/sofea/contact" element={<SofeaLayout><SofeaContact /></SofeaLayout>} />
        <Route path="/sofea/faq" element={<SofeaLayout><SofeaFaq /></SofeaLayout>} />
        <Route path="/sofea/template" element={<SofeaLayout><SofeaDesignTemplate /></SofeaLayout>} />

        {/* Template Standard (5-Page Wireframe) */}
        <Route path="/sofea/templateStandard" element={<TemplateStandardLayout><TemplateStdHome /></TemplateStandardLayout>} />
        <Route path="/sofea/templateStandard/about" element={<TemplateStandardLayout><TemplateStdAbout /></TemplateStandardLayout>} />
        <Route path="/sofea/templateStandard/services" element={<TemplateStandardLayout><TemplateStdServices /></TemplateStandardLayout>} />
        <Route path="/sofea/templateStandard/faq" element={<TemplateStandardLayout><TemplateStdFaq /></TemplateStandardLayout>} />
        <Route path="/sofea/templateStandard/contact" element={<TemplateStandardLayout><TemplateStdContact /></TemplateStandardLayout>} />

        {/* Luxury Fashion Store Routes */}
        <Route path="/luxury" element={<LuxuryLayout><LuxuryHome /></LuxuryLayout>} />
        <Route path="/luxury/collections" element={<LuxuryLayout><LuxuryCollections /></LuxuryLayout>} />
        <Route path="/luxury/brand" element={<LuxuryLayout><LuxuryBrand /></LuxuryLayout>} />
        <Route path="/luxury/contact" element={<LuxuryLayout><LuxuryContact /></LuxuryLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
