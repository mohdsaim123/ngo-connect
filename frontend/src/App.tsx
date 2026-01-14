import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";

import { HomePage } from "./pages/HomePage";
import { ExplorePage } from "./pages/ExplorePage";
import { NGOProfilePage } from "./pages/NGOProfilePage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import LoginPage from "./pages/LoginPage";
import VolunteerPage from "./pages/VolunteerPage";
import { ReportPage } from "./pages/ReportPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/ngo/:id" element={<NGOProfilePage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </Router>
  );
}
