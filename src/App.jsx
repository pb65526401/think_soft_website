// src/App.jsx
import React from 'react';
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
import Fintech from './Pages/Industries/Fintech';
import CompanyNews from './Pages/News1';
import CaseStudies from './Pages/CaseStudies'

// Resources
import Blogs from './Pages/resources/Blogs';
import Whitepapers from './Pages/resources/Whitepapers';
import ResourcesNews from './Pages/resources/News2'; // This is News2 you mentioned
import Events from './Pages/resources/Events';

// Solutions
import Finsol from './Pages/solutions/Finsol';
import EHealth from './Pages/solutions/EHealth';      
import POS from './Pages/solutions/POS';              
import TaskManager from './Pages/solutions/TaskManager'; 

// Contact
import Contact from './Pages/Contact';

// Fallback
import NotFound from './Pages/NotFound';

function App() {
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
            <Route path="/case-studies" element={<CaseStudies />} /> {/* Add this if you have CaseStudies component */}

            {/* Resources */}
            <Route path="/resources/blogs" element={<Blogs />} />
            <Route path="/resources/whitepapers" element={<Whitepapers />} />
            <Route path="/resources/news" element={<ResourcesNews />} />
            <Route path="/resources/events" element={<Events />} />

            {/* Solutions */}
            <Route path="/solutions/finsol" element={<Finsol />} />
            <Route path="/solutions/e-health" element={<EHealth />} />
            <Route path="/solutions/pos" element={<POS />} />
            <Route path="/solutions/task-manager" element={<TaskManager />} />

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