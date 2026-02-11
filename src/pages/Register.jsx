import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center font-sans text-white p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md border border-gray-600 p-8 rounded-none bg-black shadow-lg"
            >
                <h2 className="text-3xl font-bold mb-6">Sign Up</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-300 mb-1 font-medium">Email:</label>
                        <input
                            type="email"
                            placeholder="user@example.com or person1@io.gov.com"
                            className="w-full bg-[#333333] border border-gray-600 rounded-sm px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors text-sm"
                        />
                        <p className="text-xs text-gray-400 mt-1">Use @io.gov.com for IO or @sp.gov.com for SP</p>
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-1 font-medium">Password:</label>
                        <input
                            type="password"
                            className="w-full bg-[#333333] border border-gray-600 rounded-sm px-3 py-2 text-white focus:outline-none focus:border-white transition-colors"
                        />
                    </div>

                    <button className="w-full bg-[#1976D2] hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors mt-4">
                        Sign Up
                    </button>

                    <div className="mt-6 text-center">
                        <span className="text-gray-400">Already have an account? </span>
                        <Link to="/login" className="text-blue-500 hover:text-blue-400 font-bold ml-1">
                            Log in
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
