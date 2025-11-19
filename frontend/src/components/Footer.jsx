import React from "react";

function Footer() {
  return (
    <footer
      id="contact-footer"
      className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-8 mt-16 shadow-inner rounded-t-2xl"
    >
      <div className="max-w-screen-xl mx-auto px-6 text-center space-y-5">

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-8 text-sm font-medium">
          <a href="#" className="hover:text-blue-600 transition-colors">About us</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Jobs</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Press kit</a>
        </nav>

        {/* Social Media Icons */}
        <div className="flex justify-center gap-8">

          {/* Twitter */}
          <a
            href="https://twitter.com"
            aria-label="Twitter"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 hover:text-blue-500 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775A4.932 4.932 0 0 0 23.337 3a9.864 9.864 0 0 1-3.127 1.195A4.916 4.916 0 0 0 16.616 3c-2.73 0-4.942 2.21-4.942 4.936 0 .39.045.77.13 1.134C7.728 8.9 4.1 6.885 1.67 3.905a4.936 4.936 0 0 0-.67 2.48c0 1.71.87 3.22 2.188 4.106a4.907 4.907 0 0 1-2.237-.618v.06c0 2.39 1.705 4.382 3.964 4.83a4.922 4.922 0 0 1-2.224.083c.63 1.953 2.444 3.377 4.6 3.42A9.874 9.874 0 0 1 0 19.54a13.952 13.952 0 0 0 7.548 2.213c9.056 0 14.01-7.505 14.01-14.01 0-.213-.004-.425-.014-.636A10.025 10.025 0 0 0 24 4.557z" />
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="https://youtube.com"
            aria-label="YouTube"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 hover:text-red-600 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19.615 3.184a3.004 3.004 0 0 1 2.121 2.122C22 7.314 22 12 22 12s0 4.686-.264 6.694a3.004 3.004 0 0 1-2.121 2.122C17.648 21 12 21 12 21s-5.648 0-7.615-.184a3.004 3.004 0 0 1-2.121-2.122C2 16.686 2 12 2 12s0-4.686.264-6.694a3.004 3.004 0 0 1 2.121-2.122C6.352 3 12 3 12 3s5.648 0 7.615.184zM10 15.5l6-3.5-6-3.5v7z" />
            </svg>
          </a>

          {/* Facebook */}
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 hover:text-blue-700 transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 8H6v4h3v12h5V12h3.642l.358-4H14V6.333C14 5.6 14.179 5 15.293 5H18V1h-3.412C10.839 1 9 2.657 9 5.333V8z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500 mt-4">
          © {new Date().getFullYear()} — All rights reserved by{" "}
          <span className="font-semibold text-gray-700">
            ReadHub Digital
          </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
