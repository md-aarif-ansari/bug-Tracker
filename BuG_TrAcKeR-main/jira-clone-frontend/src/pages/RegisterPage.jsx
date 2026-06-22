import { useState } from "react";
import { register } from "../api/authApi";
import { setToken } from "../utils/token";
import { Mail, Lock, ArrowRight, ShieldCheck, User, Users } from "lucide-react";

function RegisterPage({ onLogin, onShowLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("DEVELOPER");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !password.trim()) return;
    setLoading(true);
    try {
      const res = await register({ name: name.trim(), email: email.trim(), password, role });
      if (res?.error) {
        setError(res.error);
        return;
      }
      if (!res?.token) {
        setError("Invalid register response.");
        return;
      }
      setToken(res.token);
      onLogin(res.token);
    } catch (err) {
      setError("Registration failed. Check inputs.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 select-none">
      
      {/* Left Column: SaaS Branding Hero */}
      <div className="hidden md:flex flex-col justify-between w-1/2 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35"></div>
        
        <div className="flex items-center gap-2.5 z-10">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-md shadow-indigo-600/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-bold tracking-wider text-sm text-slate-100 uppercase">
            Bug Tracker
          </span>
        </div>

        <div className="space-y-4 max-w-md z-10">
          <h2 className="text-3xl font-extrabold tracking-tight leading-tight text-slate-100">
            Start managing team tasks today.
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Create projects, assign developers, and track issues through robust stages of development.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-semibold z-10">
          Enterprise Release Management
        </div>
      </div>

      {/* Right Column: Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-[390px] space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Create Account
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Join the release management workspace.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-650 text-xs font-semibold p-3.5 rounded-xl border border-red-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0 animate-pulse"></span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white bg-slate-50/50"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Organization Role
              </label>
              <div className="relative">
                <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="DEVELOPER">DEVELOPER</option>
                  <option value="MANAGER">MANAGER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !name.trim() || !email.trim() || !password.trim()}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 text-xs font-bold transition-all shadow-md shadow-indigo-600/35 hover:scale-[1.01] flex items-center justify-center gap-1.5"
            >
              {loading ? "Creating..." : "Create Account"}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="pt-2 border-t border-slate-100 flex flex-col items-center gap-2 select-none">
            <span className="text-[11px] text-slate-500">Already registered?</span>
            <button
              type="button"
              className="text-xs text-indigo-600 font-bold hover:text-indigo-500 hover:underline"
              onClick={onShowLogin}
            >
              Back to sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
