import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles.css";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import UploadPage from "./pages/UploadPage";
import Dashboard from "./pages/Dashboard";
import TestPage from "./pages/TestPage";
import ResultPage from "./pages/ResultPage";
import RecommendationPage from "./pages/RecommendationPage";
import CertificationPage from "./pages/CertificationPage";

function Guard({ children }) {
  return localStorage.getItem("sgUser") ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/upload" element={<Guard><UploadPage /></Guard>} />
        <Route path="/dashboard" element={<Guard><Dashboard /></Guard>} />
        <Route path="/test" element={<Guard><TestPage /></Guard>} />
        <Route path="/result" element={<Guard><ResultPage /></Guard>} />
        <Route path="/recommend" element={<Guard><RecommendationPage /></Guard>} />
        <Route path="/certification" element={<Guard><CertificationPage /></Guard>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
