import React from "react";
import { menus } from "./Home";
import { useLocation } from "react-router-dom";
import { Bell, MessageCircle, UserRound } from "lucide-react";
const Navbar = () => {
  const location = useLocation();
  const activeMenu = menus.find((item) => item.path === location.pathname);
  return (
    <div>
      <div className="navbar">
        <div className="navbar_left">
          <h2>{activeMenu.name}</h2>
        </div>
        <div className="navbar_right">
          <MessageCircle className="navbar_icon"/>
          <Bell className="navbar_icon"/>
          <UserRound className="navbar_icon"/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
