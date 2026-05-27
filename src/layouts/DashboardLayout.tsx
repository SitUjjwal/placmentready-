import { NavLink, Outlet } from "react-router-dom";
import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  User,
  Code2,
} from "lucide-react";
import "./DashboardLayout.css";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/practice", label: "Practice", icon: Code2, end: false },
  {
    to: "/dashboard/assessments",
    label: "Assessments",
    icon: ClipboardList,
    end: false,
  },
  { to: "/dashboard/resources", label: "Resources", icon: BookOpen, end: false },
  { to: "/dashboard/profile", label: "Profile", icon: User, end: false },
] as const;

export function DashboardLayout() {
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-shell__sidebar">
        <div className="dashboard-shell__brand">Placement Ready</div>
        <nav className="dashboard-shell__nav" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `dashboard-shell__link${isActive ? " dashboard-shell__link--active" : ""}`
              }
            >
              <Icon size={20} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="dashboard-shell__main">
        <header className="dashboard-shell__header">
          <h1 className="dashboard-shell__title">Placement Prep</h1>
          <div
            className="dashboard-shell__avatar"
            role="img"
            aria-label="User avatar placeholder"
          />
        </header>
        <main className="dashboard-shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
