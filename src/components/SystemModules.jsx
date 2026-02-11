import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MessageSquare, Search, Zap } from 'lucide-react';

const modules = [
    {
        title: "AI Section Matcher",
        icon: <Search className="w-12 h-12 text-purple-400" />,
        desc: "Instant IPC section suggestions based on case narrative.",
        link: "#",
        color: "from-purple-500/20 to-blue-500/20"
    },
    {
        title: "Suspect Analyzer",
        icon: <Zap className="w-12 h-12 text-yellow-400" />,
        desc: "Behavioral analysis and history tracking of suspects.",
        link: "#",
        color: "from-yellow-500/20 to-orange-500/20"
    },
    {
        title: "Secure Chatroom",
        icon: <MessageSquare className="w-12 h-12 text-green-400" />,
        desc: "End-to-end encrypted communication for officers.",
        link: "#",
        color: "from-green-500/20 to-emerald-500/20"
    },
    {
        title: "Instant Help",
        icon: <Zap className="w-12 h-12 text-red-400" />,
        desc: "Emergency response system for immediate citizen aid.",
        link: "#",
        color: "from-red-500/20 to-pink-500/20"
    }
];

const SystemModules = () => {
    return (
        <section className="py-24 bg-deepVoid relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-tech font-bold text-white mb-16 text-center"
                >
                    Integrated Ecosystem
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {modules.map((mod, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className={`p-1 rounded-2xl bg-gradient-to-br ${mod.color} hover:shadow-2xl hover:shadow-${mod.title.split(' ')[0].toLowerCase()}-500/20 transition-all duration-300`}
                        >
                            <div className="bg-black/80 backdrop-blur-xl p-8 rounded-2xl h-full border border-white/5 relative group overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <ExternalLink className="w-6 h-6 text-white" />
                                </div>

                                <div className="mb-6">{mod.icon}</div>
                                <h3 className="text-2xl font-bold text-white mb-3">{mod.title}</h3>
                                <p className="text-gray-400 mb-6">{mod.desc}</p>

                                <button className="text-sm font-bold text-holoBlue uppercase tracking-widest hover:text-white transition-colors">
                                    Launch Module &rarr;
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SystemModules;
