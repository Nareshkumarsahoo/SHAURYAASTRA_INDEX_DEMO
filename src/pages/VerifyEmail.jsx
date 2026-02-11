import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const VerifyEmail = () => {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center font-sans text-white p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-lg border border-gray-600 p-8 rounded-none bg-black shadow-lg text-center"
            >
                <h2 className="text-2xl font-bold mb-4">Email Verification Required</h2>

                <p className="text-gray-300 mb-6 text-sm">
                    We have sent you a verification email to <span className="font-bold">drg6459@gmail.com</span>. Please verify it and log in.
                </p>

                <div className="bg-white text-black p-4 rounded mb-6 text-sm text-center opacity-80">
                    (Don't forget to check your spam folder)
                </div>

                <Link to="/login" className="inline-block px-8 py-3 bg-[#4CAF50] hover:bg-green-600 text-white font-bold rounded hover:shadow-lg transition-all">
                    Login
                </Link>
            </motion.div>
        </div>
    );
};

export default VerifyEmail;
