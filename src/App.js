import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import CanvasBackground from "./CanvasBackground";
import Footer from "./Footer";
import Navbar from "./Navbar";
import BarPage from "./pages/BarPage";
import EventsPage from "./pages/EventsPage";
import HomePage from "./pages/HomePage";
import LineupPage from "./pages/LineupPage";
import LocationPage from "./pages/LocationPage";
import ReservePage from "./pages/ReservePage";

function App() {
  return (
    <main className="app">
      <CanvasBackground />
      <Navbar />
      <Footer />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/lineup" element={<LineupPage />} />
        <Route path="/bar" element={<BarPage />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/reserve" element={<ReservePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default App;
