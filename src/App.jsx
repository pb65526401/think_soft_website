// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

// Import page components
import Home from './Pages/Home';
import Careers from './Pages/Careers';
import About from './Pages/About';
import Life from './Pages/Life';

// Services
import DataPlatform from './Pages/services/DataPlatform';
import EnterpriseAI from './Pages/services/EnterpriseAI';
import CloudConsulting from './Pages/services/CloudConsulting';
import PowerApps from './Pages/services/PowerApps';

// Industries
import Retails from './Pages/industries/Retails';
import Fintech from './Pages/industries/Fintech';
import CompanyNews from './Pages/News1';
import CaseStudies from './Pages/CaseStudies';

// Resources
import Blogs from './Pages/resources/Blogs';
import Whitepapers from './Pages/resources/Whitepapers';
import ResourcesNews from './Pages/resources/News2';
import Events from './Pages/resources/Events';

// Solutions
import Finsol from './Pages/solutions/Finsol';
import CRM from './Pages/solutions/CRM';
import HMIS from './Pages/solutions/HMIS';
import RealEstate from './Pages/solutions/RealEstate';
import LMS from './Pages/solutions/LMS';

// Contact & Fallback
import Contact from './Pages/Contact';
import NotFound from './Pages/NotFound';

// 🟢 Import n8n Chat SDK
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

function App() {
  useEffect(() => {
    // ✅ Initialize n8n chatbot once when app loads
    createChat({
      webhookUrl: 'https://ahmadkhan526401.app.n8n.cloud/webhook/e4a5537a-a0a7-4805-9459-aa82d4de565e/chat', // 🔗 Replace with your real webhook URL
      mode: 'bubble', // floating bubble mode
      theme: {
        primaryColor: '#0078D4', // ThinkSoft Blue
        chatTitle: 'ThinkSoft Assistant 🤖',
        darkMode: false,
      },
      position: 'right', // can also be 'left'
      initialMessage: '👋 Hello! I’m the ThinkSoft Assistant. How can I help you today?',
      inputPlaceholder: 'Type your message here...',
      defaultLanguage: 'en',
    });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Who we are */}
            <Route path="/about" element={<About />} />
            <Route path="/life" element={<Life />} />
            <Route path="/careers" element={<Careers />} />

            {/* What we do - Services */}
            <Route path="/services/data-platform" element={<DataPlatform />} />
            <Route path="/services/enterprise-ai" element={<EnterpriseAI />} />
            <Route path="/services/cloud-consulting" element={<CloudConsulting />} />
            <Route path="/services/power-apps" element={<PowerApps />} />

            {/* How we work - Industries */}
            <Route path="/industries/retails" element={<Retails />} />
            <Route path="/industries/fintech" element={<Fintech />} />

            {/* Company News */}
            <Route path="/news" element={<CompanyNews />} />
            <Route path="/case-studies" element={<CaseStudies />} />

            {/* Resources */}
            <Route path="/resources/blogs" element={<Blogs />} />
            <Route path="/resources/whitepapers" element={<Whitepapers />} />
            <Route path="/resources/news" element={<ResourcesNews />} />
            <Route path="/resources/events" element={<Events />} />

            {/* Solutions */}
            <Route path="/solutions/finsol" element={<Finsol />} />
            <Route path="/solutions/hmis" element={<HMIS />} />
            <Route path="/solutions/crm" element={<CRM />} />
            <Route path="/solutions/real-estate" element={<RealEstate />} />
            <Route path="/solutions/lms" element={<LMS />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
