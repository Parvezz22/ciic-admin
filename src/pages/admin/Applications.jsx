import React from 'react';
import { Search, Download } from 'lucide-react';

const Applications = () => {
    // Mock Data
    const applications = [
        { id: 1, student: 'Parvez Musharaf', internship: 'Frontend Developer', startup: 'TechNova Solutions', date: 'Dec 12, 2024', status: 'Applied' },
        { id: 2, student: 'Abrar Ul Haq', internship: 'Data Scientist', startup: 'GreenEarth AI', date: 'Dec 15, 2024', status: 'Shortlisted' },
        { id: 3, student: 'Sarah Khan', internship: 'UI/UX Designer', startup: 'FinFuture', date: 'Dec 18, 2024', status: 'Selected' },
        { id: 4, student: 'Mohamed Anis', internship: 'DevOps Engineer', startup: 'CloudScale', date: 'Dec 20, 2024', status: 'Rejected' },
        { id: 5, student: 'John Doe', internship: 'Marketing Intern', startup: 'EduTech Pro', date: 'Dec 22, 2024', status: 'Applied' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Applied':
                return 'bg-[rgba(243,107,127,0.15)] text-[#F36B7F] border-[#F36B7F]/20';
            case 'Shortlisted':
                return 'bg-[#FADADD] text-[#F36B7F] border-[#F36B7F]/30';
            case 'Selected':
                return 'bg-[#F36B7F] text-white border-[#F36B7F]';
            case 'Rejected':
                return 'bg-[#E7E2DB] text-gray-700 border-[#E7E2DB]';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-100';
        }
    };

    return (
        <div className="space-y-6 animate-fade-in bg-[#F6F2ED] p-8 min-h-screen">

            {/* Filter Bar */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E7E2DB]">
                <div className="flex flex-wrap gap-4 items-end">

                    {/* Search */}
                    <div className="flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                            Search
                        </label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search student or role..."
                                className="w-full pl-9 pr-4 py-2 bg-[#fffff] border border-[#E7E2DB] rounded-lg text-sm outline-none focus:border-[#F36B7F]"
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    {['Startup', 'Department', 'Year', 'Status'].map(filter => (
                        <div key={filter} className="w-40">
                            <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                                {filter}
                            </label>
                            <select className="w-full px-3 py-2 bg-[#FFFFF] border border-[#E7E2DB] rounded-lg text-sm text-gray-600 outline-none focus:border-[#F36B7F] cursor-pointer">
                                <option>All {filter}s</option>
                            </select>
                        </div>
                    ))}

                    {/* Export */}
                    <div className="ml-auto">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E7E2DB] text-gray-600 rounded-lg text-sm font-medium hover:bg-[#F6F2ED] transition">
                            <Download className="w-4 h-4" />
                            Export CSV
                        </button>
                    </div>

                </div>
            </div>

            {/* Applications Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E7E2DB] overflow-hidden">
                <table className="w-full text-left border-collapse">

                    <thead>
                        <tr className="bg-[#fffff] text-gray-500 text-xs uppercase tracking-wider">
                            <th className="px-6 py-4 font-bold">Student Name</th>
                            <th className="px-6 py-4 font-bold">Internship Role</th>
                            <th className="px-6 py-4 font-bold">Startup</th>
                            <th className="px-6 py-4 font-bold">Applied Date</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                        </tr>
                    </thead>


                    <tbody className="divide-y divide-[#E7E2DB]">
                        {applications.map((app) => (
                            <tr key={app.id} className="hover:bg-[#F6F2ED] transition">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {app.student}
                                </td>
                                <td className="px-6 py-4 text-gray-700">
                                    {app.internship}
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {app.startup}
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm">
                                    {app.date}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}
                                    >
                                        {app.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

        </div>
    );
};

export default Applications;
