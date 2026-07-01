import React from "react";
import { Outlet } from "react-router-dom";
import Navbarowner from "../../Components/owners/Navbarowner";
import Sidebarowner from "../../Components/owners/Sidebarowner";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbarowner />

      {/* Sidebar + Main Content */}
      <div className="flex flex-1">
        <Sidebarowner />

        <main className="flex-1 p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;