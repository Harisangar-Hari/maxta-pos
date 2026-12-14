import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import logo from "../assets/logo.png";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e?: React.FormEvent) => {
        e?.preventDefault();

        if (!username.trim() || !password.trim()) {
            setError("Enter username and password");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const res = await loginApi({ username, password });

            localStorage.setItem("token", res.accessToken);
            if (res.refreshToken) {
                localStorage.setItem("refreshToken", res.refreshToken);
            }
            localStorage.setItem("user", JSON.stringify(res.user));

            navigate("/");
        } catch (err: any) {
            setError(
                err?.response?.data?.message || "Invalid username or password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#1A0B11] flex items-center justify-center p-4 font-sans">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 space-y-5">
                {/* HEADER */}
                <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-[#EFD9DC] shadow-sm mx-auto flex items-center justify-center">
                        <img
                            src={logo}
                            alt="Maxta Logo"
                            className="h-11 w-11 object-contain"
                        />
                    </div>
                    <h1 className="text-xl font-bold mt-3 text-[#2A0D14]">
                        Cashier Login
                    </h1>
                    <p className="text-[13px] text-black/40 mt-0.5">
                        Maxta Terminal
                    </p>
                </div>

                {/* FORM */}
                <form onSubmit={handleLogin} className="space-y-3">
                    <div>
                        <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wider">
                            Username
                        </label>
                        <input
                            type="text"
                            autoFocus
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            className="w-full mt-1 border border-black/10 bg-[#FDF7F5] p-3 rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-[#A80E33]/30 focus:border-[#A80E33] transition"
                        />
                    </div>

                    <div>
                        <label className="text-[12px] font-semibold text-black/50 uppercase tracking-wider">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            className="w-full mt-1 border border-black/10 bg-[#FDF7F5] p-3 rounded-xl text-[14px] outline-none focus:ring-2 focus:ring-[#A80E33]/30 focus:border-[#A80E33] transition"
                        />
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] px-3 py-2 rounded-xl">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#A80E33] hover:bg-[#8A0B2A] text-white p-3.5 rounded-xl font-semibold tracking-wide transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-center text-[11px] text-black/30">
                    Secure POS Access Only
                </p>
            </div>
        </div>
    );
}