import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Mission = () => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section id="mission" className="py-32 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
            {/* Parallax Background */}
            <div
                className="absolute inset-0 z-0 bg-fixed bg-cover bg-center opacity-20"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")' }}
            ></div>

            <div className="absolute inset-0 bg-gradient-to-b from-deepVoid via-transparent to-deepVoid z-1"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="w-24 h-1 bg-holoBlue mx-auto mb-8"></div>
                    <h2 className="text-5xl md:text-7xl font-tech font-bold text-white mb-8 tracking-tight">
                        OUR MISSION
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
                        "To <span className="text-holoBlue font-bold">digitize</span> the FIR process,
                        reduce human errors in legal sections, and enable
                        <span className="text-purple-400 font-bold"> AI-assisted policing</span> for a
                        transparent, accountable, and fast-track justice delivery system."
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Mission;
