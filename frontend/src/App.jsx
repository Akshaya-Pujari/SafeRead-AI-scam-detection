import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Landing from "./pages/Landing";
import Analyze from "./pages/Analyze";
import History from "./pages/History";
import Login from "./pages/Login";

export default function App() {
  // This array lives here so both Analyze and History can access it
  const [scanHistory, setScanHistory] = useState([]);

  function addScan(message, result) {
    const newScan = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      preview: message.trim().slice(0, 80) + (message.length > 80 ? "..." : ""),
      risk_level: result.risk_level,
      risk_score: result.risk_score,
    };
    setScanHistory(prev => [newScan, ...prev]);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/analyze" element={<Analyze addScan={addScan} />} />
        <Route path="/history" element={<History scanHistory={scanHistory} />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}