import React, { useState } from "react";
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

const links = [
  { name: "Meals", to: "/" },
  { name: "Ingredients", to: "/" },
  { name: "Area", to: "/" },
];

function AsideMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden sm:block fixed top-0 left-0 w-64 h-screen bg-gray-50 dark:bg-gray-800 p-4">
        <div className="mb-6">
          <img src={logo} alt="logo" className="w-full" />
        </div>
        <ul className="space-y-4 font-medium mt-6">
          {links.map((link, idx) => (
            <li
              key={link.name}
              className={`px-4 ${
                idx === 0 ? "bg-primary text-white shadow-lg" : "border"
              } hover:scale-105 transition-all rounded-xl text-lg`}
            >
              <NavLink to={link.to} className="flex items-center p-2 rounded-lg">
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>


      {/* Mobile */}
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 sm:hidden">
        <img src={logo} alt="logo" className="w-32" />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 dark:text-gray-300 focus:outline-none"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="sm:hidden bg-gray-50 dark:bg-gray-800 p-4">
          <ul className="space-y-4 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block p-2 rounded-lg ${
                      isActive
                        ? "bg-black text-white"
                        : "hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default AsideMenu;
