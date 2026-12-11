import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileContactBar from './components/MobileContactBar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
import PipeLeakageRepair from './pages/PipeLeakageRepair';
import BathroomPlumbing from './pages/BathroomPlumbing';
import TapFaucetRepair from './pages/TapFaucetRepair';
import DrainageRepair from './pages/DrainageRepair';
import WaterTankPlumbing from './pages/WaterTankPlumbing';
import SanitaryFitting from './pages/SanitaryFitting';
import GeneralMaintenance from './pages/GeneralMaintenance';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />

            {/* Canonical Service Landing Pages — Basti, Uttar Pradesh */}
            <Route path="/pipe-leakage-repair-basti" element={<PipeLeakageRepair />} />
            <Route path="/bathroom-plumbing-basti" element={<BathroomPlumbing />} />
            <Route path="/tap-repair-basti" element={<TapFaucetRepair />} />
            <Route path="/drainage-repair-basti" element={<DrainageRepair />} />
            <Route path="/water-tank-plumbing-basti" element={<WaterTankPlumbing />} />
            <Route path="/sanitary-fitting-basti" element={<SanitaryFitting />} />
            <Route path="/general-plumbing-maintenance-basti" element={<GeneralMaintenance />} />

            {/* Redirect legacy location URLs to canonical Basti URLs */}
            <Route path="/pipe-leakage-repair-bhiwadi" element={<Navigate to="/pipe-leakage-repair-basti" replace />} />
            <Route path="/bathroom-plumbing-bhiwadi" element={<Navigate to="/bathroom-plumbing-basti" replace />} />
            <Route path="/tap-repair-bhiwadi" element={<Navigate to="/tap-repair-basti" replace />} />
            <Route path="/drainage-repair-bhiwadi" element={<Navigate to="/drainage-repair-basti" replace />} />
            <Route path="/water-tank-plumbing-bhiwadi" element={<Navigate to="/water-tank-plumbing-basti" replace />} />
            <Route path="/sanitary-fitting-bhiwadi" element={<Navigate to="/sanitary-fitting-basti" replace />} />
            <Route path="/general-plumbing-maintenance-bhiwadi" element={<Navigate to="/general-plumbing-maintenance-basti" replace />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <MobileContactBar />
      </div>
    </Router>
  );
}

export default App;
