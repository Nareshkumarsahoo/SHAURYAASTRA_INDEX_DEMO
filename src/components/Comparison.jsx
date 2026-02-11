import React from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const Comparison = () => {
    return (
        <section className="py-24 bg-deepVoid relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-tech font-bold text-center text-white mb-16">
                    Why <span className="text-holoBlue">SHAURYAASTRA</span>?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">

                    {/* Traditional System */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-2xl bg-white/5 border border-red-500/20 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <span className="text-9xl font-bold text-red-500">OLD</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-300 mb-6 flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-500"></span>
                            Traditional System
                        </h3>
                        <ul className="space-y-4">
                            {['Paper based workflows', 'Manual evidence tracking', 'Delays in updates', 'No AI Support', 'High risk of human error'].map((item, i) => (
                                <li key={i} className="flex items-center text-gray-400">
                                    <X className="w-5 h-5 text-red-500 mr-3" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* SHAURYAASTRA System */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-2xl bg-holoBlue/5 border border-holoBlue/30 relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.1)]"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <span className="text-9xl font-bold text-holoBlue">NEW</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-holoBlue"></span>
                            SHAURYAASTRA System
                        </h3>
                        <ul className="space-y-4">
                            {['Fully Digital Tracking', 'QR Evidence Management', 'Real-time Status Updates', 'AI IPC Suggestions', 'Automated Court PDFs'].map((item, i) => (
                                <li key={i} className="flex items-center text-white font-medium">
                                    <Check className="w-5 h-5 text-holoBlue mr-3 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Comparison;
