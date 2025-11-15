import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children, isHome }) => {
  return (
    <div className="app-root">
      <Navbar />

      {/* Home page has NO container, other pages are normal */}
      <main className={isHome ? "no-container" : "main-container"}>
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
