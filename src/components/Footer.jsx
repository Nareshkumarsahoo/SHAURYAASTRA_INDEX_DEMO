import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black/80 border-t border-white/10 pt-16 pb-8 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center mb-4">
                            <Shield className="w-8 h-8 text-holoBlue mr-2" />
                            <h2 className="text-2xl font-tech font-bold text-white tracking-tighter">SHAURYAASTRA</h2>
                        </div>
                        <p className="text-gray-400 text-sm mb-6">
                            Precision Intelligence. Decision Action. Next-generation FIR management system.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-holoBlue transition-colors">Home</Link></li>
                            <li><a href="#features" className="hover:text-holoBlue transition-colors">Features</a></li>
                            <li><a href="#process" className="hover:text-holoBlue transition-colors">How It Works</a></li>
                            <li><a href="#mission" className="hover:text-holoBlue transition-colors">Mission</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/login" className="hover:text-holoBlue transition-colors">Login</Link></li>
                            <li><Link to="/register" className="hover:text-holoBlue transition-colors">Register</Link></li>
                            <li><a href="#" className="hover:text-holoBlue transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-holoBlue transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Newsletter/Update */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for system updates.</p>
                        <div className="flex">
                            <input type="email" placeholder="Enter email" className="bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-holoBlue w-full" />
                            <button className="bg-holoBlue text-black font-bold px-4 py-2 rounded-r-lg hover:bg-cyan-400 transition-colors">Go</button>
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} SHAURYAASTRA. Government of India. All rights reserved.</p>
                    <div className="flex space-x-6 text-sm text-gray-500 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
