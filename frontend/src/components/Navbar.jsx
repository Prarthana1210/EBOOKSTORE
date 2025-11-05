import React, { useState, useEffect } from "react";

function Navbar() {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = (
    <>
      <li><a href="#">Home</a></li>
      <li><a href="#">Course</a></li>
      <li><a href="#">Contact</a></li>
      <li><a href="#">About</a></li>
    </>
  );

  return (
    <div
      className={`max-w-screen-2xl mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        sticky
          ? "shadow-lg bg-base-200 backdrop-blur-md"
          : "bg-base-100"
      }`}
    >
      <div className="navbar">
        {/* Start */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              {navItems}
            </ul>
          </div>
          <a className="text-2xl font-bold cursor-pointer">E-BOOKSTORE</a>
        </div>

        {/* End (Search → Nav → Theme Toggle → Login) */}
        <div className="navbar-end flex items-center space-x-3">
          {/* Search */}
          <div className="hidden md:block">
            <label className="input flex items-center gap-2 border rounded-md px-2">
              <svg className="h-4 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" className="grow outline-none" placeholder="Search" />
            </label>
          </div>

          {/* Nav items */}
          <div className="hidden md:flex">
            <ul className="menu menu-horizontal px-1">{navItems}</ul>
          </div>

          {/* Theme Toggle */}
          <div>
            <label className="swap swap-rotate cursor-pointer">
              <input type="checkbox" className="theme-controller" value="synthwave" />

              {/* Sun icon (Light mode) */}
              <svg
                className="swap-off fill-current w-6 h-6 text-yellow-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64 17l-.71.71a1 1 0 1 0 1.42 1.42l.71-.71a1 1 0 0 0-1.42-1.42zM12 4a1 1 0 0 0 1-1V2a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1zm6.36 1.64 0 0a1 1 0 0 0-1.42 1.42l.71.71a1 1 0 0 0 1.42-1.42zM12 6a6 6 0 1 0 6 6 6.006 6.006 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4.005 4.005 0 0 1-4 4zM4 13H2a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zm18 0h-2a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zm-3.64 3.36-.71-.71a1 1 0 0 0-1.42 1.42l.71.71a1 1 0 0 0 1.42-1.42zM12 22a1 1 0 0 0 1-1v-1a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1z" />
              </svg>

              {/* Moon icon (Dark mode) */}
              <svg
                className="swap-on fill-current w-6 h-6 text-blue-500"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64 13a1 1 0 0 0-1.05-.14 8 8 0 1 1-9.45-9.45A1 1 0 0 0 10 2a10 10 0 1 0 11.64 11z" />
              </svg>
            </label>
          </div>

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
