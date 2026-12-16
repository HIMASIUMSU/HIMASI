// src/App.jsx
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import { GlobalTechBackdrop } from "./components/TechDecor";

// Import halaman yang baru dibuat
import Home from "./pages/Home";
import About from "./pages/About";
import Kegiatan from "./pages/Kegiatan";
import Pengurus from "./pages/Pengurus";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Gallery from "./pages/Gallery";
import Timeline from "./pages/Timeline";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="himasi-app-shell relative bg-background min-h-screen text-foreground transition-colors duration-300">
      <Preloader />
      <GlobalTechBackdrop />
      <Navbar />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/kegiatan" element={<Kegiatan />} />
          <Route path="/pengurus" element={<Pengurus />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/timeline" element={<Timeline />} />
        </Routes>
        <Footer />
      </div>
      <ThemeToggle />
    </div>
  );
}

export default App;
