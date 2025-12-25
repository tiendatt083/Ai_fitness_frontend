import { useMemo, useState, useEffect } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Result from "./pages/Result";
import { getCurrentUser } from "./services/api";

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

export default function App() {
  const [results, setResults] = useState({
    analysis: null,
    workout: null,
    meal: null,
    tips: null,
    comment: null,
  });
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // Load cached results from localStorage on mount
  useEffect(() => {
    const cached = localStorage.getItem("lastResults");
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        setResults(parsed);
      } catch (e) {
        console.error("Failed to parse cached results:", e);
        localStorage.removeItem("lastResults");
      }
    }
  }, []);

  // Save results to localStorage whenever they change
  useEffect(() => {
    if (results.analysis) {
      localStorage.setItem("lastResults", JSON.stringify(results));
    }
  }, [results]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getCurrentUser()
        .then((res) => setUserName(res.data.name))
        .catch(() => setUserName(""));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("lastResults"); // Clear cached results on logout
    setUserName("");
    setResults({
      analysis: null,
      workout: null,
      meal: null,
      tips: null,
      comment: null,
    });
  };

  const layout = useMemo(
    () => (
      <div className="layout">
        <nav className="nav">
          <div>
            <strong>Nền tảng AI Fitness</strong>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {userName && (
              <span style={{ color: "#e0e0e0", fontSize: "14px" }}>
                Xin chào, <strong>{userName}</strong>
              </span>
            )}
            <Link to="/dashboard">Bảng điều khiển</Link>
            <Link to="/result">Kết quả</Link>
            <Link to="/login" onClick={handleLogout}>
              Đăng xuất
            </Link>
          </div>
        </nav>
      </div>
    ),
    [userName]
  );

  return (
    <>
      {layout}
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard
                onComplete={(data) => {
                  setResults(data);
                  navigate("/result");
                }}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result results={results} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

