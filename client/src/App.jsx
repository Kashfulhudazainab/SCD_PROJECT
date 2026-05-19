import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import Loader from './components/ui/Loader.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Generate = lazy(() => import('./pages/Generate.jsx'));
const Preview = lazy(() => import('./pages/Preview.jsx'));
const Portfolio = lazy(() => import('./pages/Portfolio.jsx'));

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<Loader fullScreen />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generate" element={<Generate />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/portfolio/:username" element={<Portfolio />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;
