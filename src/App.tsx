import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Login from "./pages/Login";
import POSPage from "./pages/pos/POSPage";
import ReturnPOSPage from "./pages/pos/ReturnPOSPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Toast from "./components/ui/toast";
import { logoutApi } from "./api/authApi";

function Shell() {
  const [page, setPage] = useState<"pos" | "return">("pos");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    await logoutApi();
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <>
      <Toast />

      <div className="flex items-center gap-2 px-3 py-2.5 bg-[#1A0B11] border-b border-white/5 sticky top-0 z-30">
        <button
          onClick={() => setPage("pos")}
          className={`px-5 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all ${page === "pos"
            ? "bg-[#A80E33] text-white shadow-[0_8px_18px_-8px_rgba(168,14,51,0.9)]"
            : "text-white/50 hover:text-white/85 hover:bg-white/5"
            }`}
        >
          POS
        </button>

        <button
          onClick={() => setPage("return")}
          className={`px-5 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all ${page === "return"
            ? "bg-[#7A1436] text-white shadow-[0_8px_18px_-8px_rgba(122,20,54,0.9)]"
            : "text-white/50 hover:text-white/85 hover:bg-white/5"
            }`}
        >
          Returns
        </button>

        {/* SPACER */}
        <div className="flex-1" />

        {/* USER + LOGOUT */}
        {user && (
          <div className="flex items-center gap-3 pr-1">
            <div className="text-right leading-tight">
              <p className="text-[12px] font-medium text-white/80">
                {user.fullName || user.username}
              </p>
              <p className="text-[10px] font-mono text-white/40 uppercase">
                {user.role}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-full text-[12px] font-semibold bg-[#A80E33]/15 text-[#FF9A9A] hover:bg-[#A80E33]/25 hover:text-white transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {page === "pos" && <POSPage />}
      {page === "return" && <ReturnPOSPage />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Shell />
            </ProtectedRoute>
          }
        />

        {/* Any unknown path → home (which will redirect to /login if not authed) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}