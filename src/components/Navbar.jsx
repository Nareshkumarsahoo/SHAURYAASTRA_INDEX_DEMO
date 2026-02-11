import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-opacity-10 backdrop-blur-md bg-white border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Shield className="w-8 h-8 text-holoBlue mr-2" />
                        <Link to="/" className="text-2xl font-tech font-bold text-holoBlue tracking-tighter hover:text-white transition-colors">
                            SHAURYAASTRA
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
                            <a href="#features" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Features</a>
                            <a href="#process" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">How It Works</a>
                            <a href="#mission" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Mission</a>
                            <a href="#contact" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link to="/login" className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-transparent border border-holoBlue hover:bg-holoBlue/10 transition-all">
                            Login
                        </Link>
                        <Link to="/register" className="px-4 py-2 rounded-lg text-sm font-medium text-black bg-holoBlue hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                            Register
                        </Link>
                        <Link to="/emergency" className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-alertRed hover:bg-red-600 transition-all shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse">
                            Emergency Help
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            type="button"
                            className="bg-gray-900 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-deepVoid/95 backdrop-blur-xl border-b border-white/10" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" onClick={toggleMenu} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        <a href="#features" onClick={toggleMenu} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Features</a>
                        <a href="#process" onClick={toggleMenu} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">How It Works</a>
                        <a href="#mission" onClick={toggleMenu} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Mission</a>
                        <a href="#contact" onClick={toggleMenu} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Contact</a>
                    </div>
                    <div className="pt-4 pb-4 border-t border-gray-700">
                        <div className="flex flex-col space-y-3 px-5">
                            <Link to="/login" onClick={toggleMenu} className="block px-4 py-2 rounded-lg text-base font-medium text-center text-white border border-holoBlue hover:bg-holoBlue/10">Login</Link>
                            <Link to="/register" onClick={toggleMenu} className="block px-4 py-2 rounded-lg text-base font-medium text-center text-black bg-holoBlue hover:bg-cyan-400">Register</Link>
                            <Link to="/emergency" onClick={toggleMenu} className="block px-4 py-2 rounded-lg text-base font-medium text-center text-white bg-alertRed hover:bg-red-600">Emergency Help</Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
