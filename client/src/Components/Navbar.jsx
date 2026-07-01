import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets, menuLinks } from "../assets/Assets/assets";

function Navbar({ setShowLogin }) {
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">

            <div className="flex items-center bg-blue-50 justify-between text-gray-700 px-6 md:px-16 lg:px-24 xl:px-32 py-4">

                {/* LOGO */}
                <Link to="/">
                    <img src={assets.logo} alt="logo" className="h-8" />
                </Link>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-6">

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center gap-6 text-gray-600">
                        {menuLinks.map((link, index) => (
                            <Link
                                key={index}
                                to={link.path}
                                className={`hover:text-blue-500 transition ${
                                    location.pathname === link.path
                                        ? "text-blue-500 font-semibold"
                                        : ""
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Search */}
                    <div className="hidden lg:flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-full w-56">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-transparent outline-none text-sm"
                        />
                        <img src={assets.search_icon} alt="search" className="h-4" />
                    </div>

                    {/* Dashboard */}
                    <button
                        onClick={() => navigate("/Owner")}
                        className="hidden md:block text-gray-600 cursor-pointer hover:text-blue-500"
                    >
                        Dashboard
                    </button>

                    {/* Login */}
                    <button
                        onClick={() => setShowLogin(true)}
                        className="hidden md:block px-6 py-2 cursor-pointer bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
                    >
                        Login
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="sm:hidden cursor-pointer"
                        aria-label="menu"
                        onClick={() => setOpen(!open)}
                    >
                        <img
                            src={open ? assets.close_icon : assets.menu_icon}
                            alt="menu"
                        />
                    </button>

                </div>
            </div>

            {/* Overlay */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/30 md:hidden"
                />
            )}

        </header>
    );
}

export default Navbar;