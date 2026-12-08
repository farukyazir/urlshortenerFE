import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Link2,
  Link,
  LogOut,
  Settings,
  UserRound,
  MessageCircle,
  Bell,
  KeyRound,
} from "lucide-react";
export const menus = [
  {
    path: "/dashboard",
    name: "DashBoard",
    icon: <LayoutDashboard />,
  },
  {
    path: "/shortenurl",
    name: "Shorten URLs",
    icon: <Link />,
  },
  {
    path: "/myurl",
    name: "My URLs",
    icon: <Link2 />,
  },
  {
    path: "/profile",
    name: "Profile",
    icon: <UserRound />,
  },
  {
    path: "/settings",
    name: "Settings",
    icon: <Settings />,
  },
  {
    path: "/logout",
    name: "Logout",
    icon: <LogOut />,
  },
];
const Home = () => {
  return (
    <div className="sidebar">
      <div className="sidebar_dashboard">
        <div className="sidebar_header">
          <img
            src="/urlshortener logo.png"
            alt="LinkShort Logo"
            className="sidebar_logo"
          />
        </div>

        <div className="sidebar_sections">
          {menus.map((item) => (
            <div key={item.path} className="sidebar_menu">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `sidebar_link ${isActive ? "active" : ""}`
                }
              >
                <span className="sidebar_icon">{item.icon}</span>

                <span className="sidebar_name">{item.name}</span>
              </NavLink>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};
export default Home;
