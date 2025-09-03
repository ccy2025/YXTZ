import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import ProductionDetail from "@/pages/ProductionDetail";
import EnergyDetail from "@/pages/EnergyDetail";
import PersonnelDetail from "@/pages/PersonnelDetail";
import SafetyDetail from "@/pages/SafetyDetail";
import EquipmentDetail from "@/pages/EquipmentDetail";
import VideoDetail from "@/pages/VideoDetail";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/production-detail" element={<ProductionDetail />} />
        <Route path="/energy-detail" element={<EnergyDetail />} />
        <Route path="/personnel-detail" element={<PersonnelDetail />} />
        <Route path="/safety-detail" element={<SafetyDetail />} />
        <Route path="/equipment-detail" element={<EquipmentDetail />} />
        <Route path="/video-detail" element={<VideoDetail />} />
      </Routes>
    </AuthContext.Provider>
  );
}
