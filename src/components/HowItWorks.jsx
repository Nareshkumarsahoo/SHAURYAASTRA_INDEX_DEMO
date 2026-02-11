import React from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Search, Gavel, CheckCircle } from 'lucide-react';

const steps = [
    {
        icon: <FileEdit className="w-8 h-8" />,
        title: "User Files Complaint",
        desc: "Citizen registers FIR with evidence via secure portal."
    },
    {
        icon: <Search className="w-8 h-8" />,
        title: "IO Investigation",
        desc: "Officer verifies details, uses AI Section Matcher, and adds findings."
    },
    {
        icon: <CheckCircle className="w-8 h-8" />,
        title: "SP Approval",
        desc: "Superintendent reviews the case and approves court forwarding."
    },
    {
        icon: <Gavel className="w-8 h-8" />,
        title: "Court Submission",
        desc: "Automated PDF generation for legal proceedings."
    }
];

const HowItWorks = () => {
    return (
        <section id="process" className="py-24 bg-black/40 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-tech font-bold text-white mb-4">
                        How It Works
                    </h2>
                    <p className="text-gray-400 text-lg">Streamlined workflow from complaint to court.</p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[40px] left-0 w-full h-1 bg-white/10">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, ease: "linear" }}
                            className="h-full bg-holoBlue shadow-[0_0_15px_rgba(6,182,212,0.8)]"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.4 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-deepVoid border-2 border-holoBlue flex items-center justify-center text-holoBlue mb-6 shadow-[0_0_20px_rgba(6,182,212,0.3)] z-10">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-gray-400 text-sm">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
