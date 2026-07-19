import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [kgid, setKgid] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginWithKgid } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginWithKgid(kgid.trim());
      navigate("/");
    } catch {
      setError("No employee record found for that KGID. Check the number and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-[11px] tracking-[0.2em] text-brass uppercase">Karnataka Police</div>
          <h1 className="font-display text-3xl text-paper mt-1">FIR System</h1>
        </div>
        <form onSubmit={handleSubmit} className="card bg-white/5 border-white/10">
          <label className="field-label text-paper/70">Karnataka Government ID (KGID)</label>
          <input
            className="field-input bg-white/5 border-white/20 text-paper placeholder:text-paper/30"
            value={kgid}
            onChange={(e) => setKgid(e.target.value)}
            placeholder="e.g. KA-4430-2019"
            required
          />
          <p className="text-xs text-paper/40 mt-2 mb-4">
            Sign-in credentials are verified by Zoho Catalyst Authentication;
            this form exchanges your verified identity for a session.
          </p>
          <p className="text-xs text-paper/40 mt-2 mb-4">
            For now try KId : KA-4430-2019
          </p>
          {error && <p className="text-signal-red text-sm mb-3">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Verifying..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
