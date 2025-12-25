import React from "react";
import AsideMenu from "../Components/AsideMenu";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">

      <AsideMenu />

      <main className="flex-1 p-6 mt-0 sm:ml-64">
        <Outlet />
      </main>

      <Footer />
      
    </div>
  );
}

export default Layout;
