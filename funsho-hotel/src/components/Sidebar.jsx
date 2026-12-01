import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BedDouble,
  CalendarDays,
  Users,
  CreditCard,
  ClipboardList,
  BarChart3,
  Settings,
  Bell,
  LogOut,
} from "lucide-react";

import "./Sidebar.css";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Room Management", path: "/rooms", icon: BedDouble },
  { name: "Reservations", path: "/reservations", icon: CalendarDays },
  { name: "Guests", path: "/guests", icon: Users },
  { name: "Payments", path: "/payments", icon: CreditCard },
  { name: "Housekeeping", path: "/housekeeping", icon: ClipboardList },
  { name: "Reports", path: "/reports", icon: BarChart3 },
];

function Sidebar() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    try {
      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to contact the server. Please try again.");
      setIsLoggingOut(false);
    }
  };
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/Logo.png" alt="Funsho Hotel Logo" />
        <div>
          <h2>FUNSHO</h2>
          <span>HOTEL MANAGEMENT</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <NavLink to="/notifications" className="sidebar-link">
          <Bell size={19} />
          <span>Notifications</span>
        </NavLink>

        <NavLink to="/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button
          className="sidebar-link logout-link"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          <LogOut size={19} />
          <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>

      <div className="sidebar-footer">
        <p>FUNSHO HOTEL</p>
        <span>Stay Relaxed. Feel at Home.</span>
      </div>
    </aside>
  );
}

export default Sidebar;
