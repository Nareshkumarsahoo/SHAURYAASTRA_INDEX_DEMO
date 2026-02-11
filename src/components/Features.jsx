import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Brain, QrCode, Activity, Users, MessageSquare, Bell, FileText } from 'lucide-react';
import TiltCard from './TiltCard';

const features = [
    {
        icon: <Shield className="w-8 h-8 text-white" />,
        title: "Secure FIR Registration",
        description: "End-to-end encrypted complaint filing with digital signatures.",
        color: "bg-blue-600"
    },
    {
        icon: <Brain className="w-8 h-8 text-white" />,
        title: "AI Section Matcher",
        description: "Intelligent IPC section suggestions based on case details.",
        color: "bg-purple-600"
    },
    {
        icon: <QrCode className="w-8 h-8 text-white" />,
        title: "Evidence QR Tracking",
        description: "Generate unique QR codes for physical evidence management.",
        color: "bg-green-600"
    },
    {
        icon: <Activity className="w-8 h-8 text-white" />,
        title: "Case Status Monitoring",
        description: "Real-time tracking of investigation progress for all stakeholders.",
        color: "bg-yellow-600"
    },
    {
        icon: <Users className="w-8 h-8 text-white" />,
        title: "Suspect Behavior Analyzer",
        description: "AI-driven analysis of suspect history and behavioral patterns.",
        color: "bg-red-600"
    },
    {
        icon: <MessageSquare className="w-8 h-8 text-white" />,
        title: "Secure Officer Chatroom",
        description: "Encrypted channels for IOs and SPs to coordinate cases.",
        color: "bg-indigo-600"
    },
    {
        icon: <Bell className="w-8 h-8 text-white" />,
        title: "Real-Time Notifications",
        description: "Instant SMS/Email alerts for case updates.",
        color: "bg-orange-600"
    },
    {
        icon: <FileText className="w-8 h-8 text-white" />,
        title: "Court-Ready PDF",
        description: "Auto-generate standardized charge sheets and reports.",
        color: "bg-pink-600"
    }
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-[#0a0f1c] relative overflow-visible">

            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block p-2 px-4 rounded-full bg-holoBlue/10 border border-holoBlue/30 text-holoBlue text-sm font-bold tracking-widest uppercase mb-4"
                    >
                        System Capabilities
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-tech font-bold text-white mb-4"
                    >
                        Operational <span className="text-holoBlue">Intelligence</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Equipped with state-of-the-art tools designed for the modern police force.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <TiltCard key={index} className="h-full">
                            <div className="h-full p-8 rounded-2xl bg-[#0f172a] border border-white/5 hover:border-holoBlue/40 shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all group">
                                <div className={`mb-6 p-4 rounded-xl w-fit ${feature.color} shadow-lg shadow-${feature.color.replace('bg-', '')}/30 group-hover:scale-110 transition-transform duration-300`}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-holoBlue transition-colors">{feature.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>

                                {/* Decorative Elements */}
                                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/10 group-hover:bg-holoBlue transition-colors"></div>
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-holoBlue/0 to-transparent group-hover:via-holoBlue/50 transition-all duration-500"></div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
