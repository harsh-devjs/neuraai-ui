"use client";
import logo from "../assets/logo.png";
import { navItems } from "../constants/index";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="px-4 m-auto relative text-sm container">
        <div className="flex items-center justify-between">
          <div className="flex items-center shrink-0">
            <img src={logo} alt="" className="h-10 w-10 mr-2" />
            <span className="text-xl tracking-tight">NeuraAi</span>
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li className="" key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex justify-center space-x-8">
            <a href="#" className="py-2 px-3 border rounded-md">
              Sign In
            </a>
            <a
              href="#"
              className="py-2 px-3 bg-gradient-to-r from-orange-500 to-orange-800 rounded-md"
            >
              Sign Up
            </a>
          </div>

          <div
            onClick={() => toggleMenu()}
            className="flex-col md:flex lg:hidden justify-end"
          >
            {menuOpen ? <X /> : <Menu />}
          </div>
        </div>
        {menuOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
            <ul className="">
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>

            <div className="flex space-x-8 mt-8">
              <a href="#" className="py-2 px-3 border rounded-md">
                Sign In
              </a>
              <a
                href="#"
                className="py-2 px-3 bg-gradient-to-r from-orange-500 to-orange-800 rounded-md"
              >
                Sign Up
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
