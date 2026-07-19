import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/cases", label: "FIR Register" },
  { to: "/cases/new", label: "Register New FIR" },
  { to: "/query", label: "Ask the Record" },
];

export default function Shell() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 shrink-0 bg-ink text-paper flex flex-col">
        <div className="px-6 py-6 border-b border-white/10">
          <div className="text-[11px] tracking-[0.2em] text-brass uppercase">Karnataka Police</div>
          <div className="font-display text-xl leading-tight mt-1">FIR System</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-sm px-3 py-2 text-sm transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-paper/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-white/10">
          <button onClick={logout} className="w-full text-left px-3 py-2 text-sm text-paper/60 hover:text-white">
            Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 bg-paper">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
