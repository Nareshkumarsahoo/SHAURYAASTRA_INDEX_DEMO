import React from 'react';
import { Mail, Phone, MapPin, AlertTriangle } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-black/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-4xl font-tech font-bold text-white mb-8">Get In Touch</h2>
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10 mr-4">
                                    <Mail className="w-6 h-6 text-holoBlue" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Email Support</h3>
                                    <p className="text-gray-400">support@shauryastra.gov.in</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10 mr-4">
                                    <Phone className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Helpline</h3>
                                    <p className="text-gray-400">1800-100-200 (24/7 Toll Free)</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10 mr-4">
                                    <MapPin className="w-6 h-6 text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Headquarters</h3>
                                    <p className="text-gray-400">Cyber Crime Division, New Delhi, India</p>
                                </div>
                            </div>

                            <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center">
                                <AlertTriangle className="w-8 h-8 text-red-500 mr-4" />
                                <div>
                                    <h3 className="text-red-400 font-bold">Emergency Assistance</h3>
                                    <p className="text-red-300/80 text-sm">For immediate threats, use the SOS button in the navbar.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl">
                        <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-holoBlue transition-colors w-full" />
                                <input type="text" placeholder="Last Name" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-holoBlue transition-colors w-full" />
                            </div>
                            <input type="email" placeholder="Email Address" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-holoBlue transition-colors w-full" />
                            <textarea rows="4" placeholder="Your Message" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-holoBlue transition-colors w-full"></textarea>
                            <button className="w-full bg-holoBlue text-black font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
