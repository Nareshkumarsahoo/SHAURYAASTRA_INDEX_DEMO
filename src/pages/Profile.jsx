import React from 'react';
import { motion } from 'framer-motion';

const Profile = () => {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center font-sans text-white p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-2xl bg-[#E0E0E0] p-6 rounded-lg shadow-lg text-black"
            >
                <div className="mb-6">
                    <h2 className="text-[#1565C0] text-3xl font-bold border-b-4 border-[#1565C0] inline-block pb-1 mb-2">Complete Your Profile</h2>
                    <p className="bg-[#1565C0] text-white p-2 text-sm font-medium">Please complete your profile to register complaints</p>
                </div>

                <form className="space-y-4">
                    <div>
                        <label className="block bg-[#1565C0] text-white w-fit px-3 py-1 font-bold mb-1 text-sm">Full Name *</label>
                        <input type="text" className="w-full bg-black text-white p-2 border border-gray-400 rounded-sm" />
                    </div>

                    <div>
                        <label className="block bg-[#1565C0] text-white w-fit px-3 py-1 font-bold mb-1 text-sm">Phone Number *</label>
                        <input type="text" placeholder="10-digit mobile number" className="w-full bg-black text-white p-2 border border-gray-400 rounded-sm placeholder-blue-300 placeholder:text-sm" />
                    </div>

                    <div>
                        <label className="block bg-[#1565C0] text-white w-fit px-3 py-1 font-bold mb-1 text-sm">Address *</label>
                        <textarea rows="3" className="w-full bg-black text-white p-2 border border-gray-400 rounded-sm"></textarea>
                    </div>

                    <div>
                        <label className="block bg-[#1565C0] text-white w-fit px-3 py-1 font-bold mb-1 text-sm">Aadhaar Card Number *</label>
                        <input type="text" placeholder="12-digit Aadhaar number" className="w-full bg-black text-white p-2 border border-gray-400 rounded-sm placeholder-blue-300 placeholder:text-sm" />
                    </div>

                    <div>
                        <label className="block bg-[#1565C0] text-white w-fit px-3 py-1 font-bold mb-1 text-sm">Current Location</label>
                        <button type="button" className="bg-[#1976D2] hover:bg-blue-700 text-white font-medium py-2 px-6 rounded shadow-md mt-1 mb-4">
                            Get Current Location
                        </button>
                    </div>

                    <button className="w-full bg-[#388E3C] hover:bg-green-700 text-white font-bold py-3 rounded shadow-md transition-colors text-lg">
                        Save Profile
                    </button>

                </form>
            </motion.div>
        </div>
    );
};

export default Profile;
