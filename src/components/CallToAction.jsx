import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CallToAction = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-purple-900/40 z-0"></div>

            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-white mb-8"
                >
                    Ready to Transform Digital Justice?
                </motion.h2>

                <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <Link to="/register" className="px-10 py-4 bg-holoBlue text-black font-bold rounded-lg hover:bg-cyan-400 transition-all shadow-[0_0_25px_rgba(6,182,212,0.6)] text-lg">
                        Register Now
                    </Link>
                    <a href="#features" className="px-10 py-4 border border-holoBlue/50 text-holoBlue font-bold rounded-lg hover:bg-holoBlue/10 transition-all text-lg">
                        Explore System
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
