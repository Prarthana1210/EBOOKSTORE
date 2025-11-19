import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  const element = document.documentElement;

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/course">Course</Link></li>
      <li><Link to="#contact-footer">Contact</Link></li>
      <li><Link to="#">About</Link></li>
    </>
  );

  return (
    <div
      className={`max-w-screen-2xl mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        sticky
          ? "shadow-md bg-base-200 dark:bg-slate-600 dark:text-white ease-in-out"
          : ""
      }`}
    >
      <div className="navbar">
        <div className="navbar-start">

          {/* Mobile Menu */}
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>

          {/* Logo */}
          <Link to="/" className="text-2xl font-bold cursor-pointer">
            E-BOOKSTORE
          </Link>
        </div>

        {/* Right Side (Search + Nav + Toggle + Login) */}
        <div className="navbar-end flex items-center space-x-3">

          {/* Search */}
          <div className="hidden md:block">
            <label className="input flex items-center gap-2 border rounded-md px-2">
              <svg className="h-4 opacity-50" xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5"
                  fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" className="grow outline-none" placeholder="Search" />
            </label>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex">
            <ul className="menu menu-horizontal px-1">{navItems}</ul>
          </div>

          {/* Theme Toggle */}
          <label className="swap swap-rotate cursor-pointer">
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={() =>
                setTheme(theme === "light" ? "dark" : "light")
              }
            />

            {/* Light */}
            <svg className="swap-off fill-current w-7 h-7 text-yellow-400"
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M5.64 17l-.71.71a1 1 0 1 0 1.42 1.42l.71-.71a1 1 0 0 0-1.42-1.42zM12 
              4a1 1 0 0 0 1-1V2a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1zm6.36 
              1.64a1 1 0 0 0-1.42 1.42l.71.71a1 1 0 0 0 
              1.42-1.42zM12 6a6 6 0 1 0 6 6 6.006 6.006 0 0 0-6-6zM4 
              13H2a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zm18 0h-2a1 1 0 1 
              0 0 2h2a1 1 0 1 0 0-2zM12 22a1 1 0 0 0 1-1v-1a1 1 0 1 
              0-2 0v1a1 1 0 0 0 1 1z" />
            </svg>

            {/* Dark */}
            <svg className="swap-on fill-current w-6 h-6 text-blue-500"
              xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M21.64 13a1 1 0 0 0-1.05-.14 
              8 8 0 1 1-9.45-9.45A1 1 0 0 0 10 2a10 
              10 0 1 0 11.64 11z" />
            </svg>
          </label>

          {/* Login */}
          <button className="bg-black text-white px-3 py-2 rounded-md hover:bg-slate-800 duration-300">
            Login
          </button>

        </div>
      </div>
    </div>
  );
}

export default Navbar;
