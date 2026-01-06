import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="px-6 py-6">
      <nav className="flex flex-col gap-2 md:flex-row md:gap-8 text-white font-heading">
        <Link to="/">VIDEO GAMES</Link>
        <Link to="/contact">CONTACT</Link>
      </nav>
    </header>
  );
}

export default Header;
