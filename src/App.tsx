import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Nav } from "./components/layout/Nav";
import { HomePage } from "./pages/HomePage";
import { LivedExperiencesPage } from "./pages/LivedExperiencesPage";
import { CommunityPage } from "./pages/CommunityPage";
import { ReadingsPage } from "./pages/ReadingsPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="page">
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lived-experiences" element={<LivedExperiencesPage />} />
          <Route path="/community-resources" element={<CommunityPage />} />
          <Route path="/my-readings" element={<ReadingsPage />} />
        </Routes>
      </main>
    </div>
  );
}
