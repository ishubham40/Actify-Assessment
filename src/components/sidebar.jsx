import React from "react";
import { NavLink } from "react-router-dom";
import "./sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Dashboard</h2>
      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          Dashboard
        </NavLink>
        <NavLink to="/profile" className="sidebar-link">
          Profile
        </NavLink>
        <a href="#" className="sidebar-link">Inbox</a>
        <a href="#" className="sidebar-link">My Jobs</a>
        <a href="#" className="sidebar-link">Test Results</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
