import React, { useState } from 'react';
import {
    Search,
    Plus,
    Eye,
    Power,
    RefreshCw,
    Copy
} from 'lucide-react';

const Startups = () => {
    const [showModal, setShowModal] = useState(false);

    const startups = [
        { id: 1, name: 'TechNova Solutions', email: 'contact@technova.com', status: 'Active', internships: 12 },
        { id: 2, name: 'GreenEarth AI', email: 'hr@greenearth.ai', status: 'Active', internships: 5 },
        { id: 3, name: 'CloudScale', email: 'admin@cloudscale.io', status: 'Disabled', internships: 8 },
        { id: 4, name: 'FinFuture', email: 'hello@finfuture.com', status: 'Active', internships: 3 },
        { id: 5, name: 'EduTech Pro', email: 'support@edutech.pro', status: 'Active', internships: 1 },
    ];

    return (
        <div className="space-y-6 animate-fade-in bg-[#F6F2ED] p-8 min-h-screen">

            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search startups..."
                        className="w-full pl-10 pr-4 py-2.5 bg-white
                                   border border-[#E7E2DB] rounded-lg
                                   focus:ring-2 focus:ring-[#FADADD]
                                   focus:border-[#F36B7F]
                                   transition-all outline-none"
                    />
                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-5 py-2.5
                               bg-[#F36B7F] text-white rounded-lg
                               hover:shadow-lg hover:shadow-[#FADADD]
                               transition-all"
                >
                    <Plus className="w-5 h-5" />
                    Create Startup Account
                </button>
            </div>

            {/* Startups Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E7E2DB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#fffff] text-gray-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-bold">Startup Name</th>
                                <th className="px-6 py-4 font-bold">Email ID</th>
                                <th className="px-6 py-4 font-bold">Status</th>
                                <th className="px-6 py-4 font-bold text-center">Internships Posted</th>
                                <th className="px-6 py-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#E7E2DB]">
                            {startups.map((startup) => (
                                <tr
                                    key={startup.id}
                                    className="hover:bg-[#FADADD]/30 transition-colors"
                                >
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        {startup.name}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {startup.email}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                            ${startup.status === 'Active'
                                                    ? 'bg-[#FADADD] text-[#F36B7F]'
                                                    : 'bg-[#E7E2DB] text-gray-600'
                                                }`}
                                        >
                                            {startup.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-900">
                                        {startup.internships}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end items-center gap-2">
                                            <button
                                                className="p-2 rounded-full text-gray-500
                                                           hover:bg-[#FADADD] hover:text-[#F36B7F]
                                                           transition-colors"
                                                title="View Details"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>

                                            <button
                                                className="p-2 rounded-full text-gray-500
                                                           hover:bg-[#FADADD] hover:text-[#F36B7F]
                                                           transition-colors"
                                                title="Reset Credentials"
                                            >
                                                <RefreshCw className="w-4 h-4" />
                                            </button>

                                            <button
                                                className={`p-2 rounded-full transition-colors
                                                ${startup.status === 'Active'
                                                        ? 'text-gray-500 hover:bg-[#FADADD] hover:text-red-500'
                                                        : 'text-red-500 hover:bg-[#FADADD] hover:text-[#F36B7F]'
                                                    }`}
                                                title={startup.status === 'Active' ? 'Disable' : 'Enable'}
                                            >
                                                <Power className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Startup Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center
                                bg-black/40 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 m-4 animate-scale-up">

                        <h3 className="text-xl font-bold text-gray-800 mb-6">
                            Create Startup Account
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Startup Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter startup name"
                                    className="w-full px-4 py-2 bg-[#fffff]
                                               border border-[#E7E2DB] rounded-lg
                                               focus:ring-2 focus:ring-[#FADADD]
                                               focus:border-[#F36B7F]
                                               outline-none transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Official Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="Enter email address"
                                    className="w-full px-4 py-2 bg-[#fffff]
                                               border border-[#E7E2DB] rounded-lg
                                               focus:ring-2 focus:ring-[#FADADD]
                                               focus:border-[#F36B7F]
                                               outline-none transition-all"
                                />
                            </div>

                            {/* Generated Credentials */}
                            <div className="p-4 bg-[#fffff] rounded-xl border border-[#E7E2DB] space-y-3">
                                <p className="text-xs font-semibold text-gray-500 uppercase">
                                    Generated Credentials
                                </p>

                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-gray-400">Temp Password</p>
                                        <p className="font-mono text-sm font-medium text-gray-800">
                                            Start@2025#Crescent
                                        </p>
                                    </div>

                                    <button
                                        className="p-2 bg-white border border-[#E7E2DB]
                                                   rounded-lg text-gray-500
                                                   hover:border-[#F36B7F] hover:text-[#F36B7F]
                                                   transition-colors"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 px-4 py-2.5 border border-[#E7E2DB]
                                           text-gray-600 rounded-lg font-medium
                                           hover:bg-[#F6F2ED] transition-colors"
                            >
                                Cancel
                            </button>

                            <button
                                className="flex-1 px-4 py-2.5 bg-[#F36B7F] text-white
                                           rounded-lg font-medium
                                           hover:shadow-lg hover:shadow-[#FADADD]
                                           transition-all"
                            >
                                Create Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Startups;
