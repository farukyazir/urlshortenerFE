
import React from "react";
import Home from "./Home";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="layout_container">
      <Home />


      <div className="layout_content">
        <Navbar/>
        <div>
          <Outlet/>
        </div>
      </div>
    </div>
  );
};

export default Layout;
