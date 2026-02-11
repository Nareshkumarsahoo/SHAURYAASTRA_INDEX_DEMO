import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Lock, Activity, Database } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    useEffect(() => {
        // GSAP Animation for "Cyber Particles"
        const ctx = gsap.context(() => {
            gsap.to(".cyber-grid", {
                backgroundPosition: "0px 100px",
                duration: 20,
                repeat: -1,
                ease: "linear"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050b14] perspective-1000">

            {/* 3D Cyber Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 transform-gpu perspective-3d">
                <div className="cyber-grid absolute inset-0 bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:40px_40px] [transform:rotateX(60deg)_scale(2)] origin-top h-[200%]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050b14]/80 to-[#050b14]"></div>
            </div>

            {/* Floating Elements */}
            <motion.div style={{ y: y1, x: -100 }} className="absolute top-1/4 left-10 text-holoBlue/10 opacity-50 hidden lg:block">
                <Shield size={200} strokeWidth={0.5} />
            </motion.div>
            <motion.div style={{ y: y2, x: 100 }} className="absolute bottom-1/4 right-10 text-purple-500/10 opacity-50 hidden lg:block">
                <Database size={200} strokeWidth={0.5} />
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl">

                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-holoBlue/10 border border-holoBlue/30 text-holoBlue text-sm font-medium mb-6 animate-pulse">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-holoBlue opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-holoBlue"></span>
                    </span>
                    <span>CYBER SHIELD ACTIVE</span>
                </div>

                <motion.h1
                    initial={{ opacity: 0, rotateX: 90 }}
                    animate={{ opacity: 1, rotateX: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    className="text-6xl md:text-8xl font-tech font-extrabold tracking-tight mb-6 leading-tight"
                >
                    <span className="text-white">Advanced Cyber</span> <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-holoBlue via-cyan-400 to-blue-600 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                        Defense
                    </span> <span className="text-white">System</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-xl md:text-2xl text-gray-400 font-light tracking-wide mb-10 max-w-3xl mx-auto"
                >
                    Next-generation intelligence platform integrating AI threat detection,
                    blockchain evidence protection, and quantum-safe encryption.
                </motion.p>

                {/* Stats / Dashboard Preview Cards (Fake 3D) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12"
                >
                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-holoBlue/50 transition-colors group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-holoBlue/20 rounded-lg text-holoBlue"><Shield size={24} /></div>
                            <span className="text-green-400 text-xs font-bold px-2 py-1 bg-green-400/10 rounded">+12.5%</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">99.9%</h3>
                        <p className="text-gray-400 text-sm">System Uptime</p>
                    </div>

                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-purple-500/50 transition-colors group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400"><Activity size={24} /></div>
                            <span className="text-holoBlue text-xs font-bold px-2 py-1 bg-holoBlue/10 rounded">Active</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">24/7</h3>
                        <p className="text-gray-400 text-sm">Real-time Monitoring</p>
                    </div>

                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-red-500/50 transition-colors group">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-red-500/20 rounded-lg text-red-500"><Lock size={24} /></div>
                            <span className="text-red-400 text-xs font-bold px-2 py-1 bg-red-400/10 rounded">Secure</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-1">AES-256</h3>
                        <p className="text-gray-400 text-sm">Encryption Standard</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 }}
                    className="flex flex-col sm:flex-row justify-center gap-6"
                >
                    <Link to="/login" className="group relative px-8 py-4 bg-holoBlue text-black font-bold text-lg rounded-lg overflow-hidden transition-all hover:bg-cyan-300">
                        <span className="relative z-10 flex items-center">
                            Access Platform <Shield className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </Link>

                    <a href="#features" className="px-8 py-4 border border-white/20 text-white font-bold text-lg rounded-lg hover:bg-white/5 hover:border-white/40 transition-all backdrop-blur-sm">
                        View Operations
                    </a>
                </motion.div>

            </div>

        </div>
    );
};

export default Hero;
