import React from 'react';
import {
    Search,
    Filter,
    Eye,
    CheckCircle,
    XCircle,
    Clock
} from 'lucide-react';

const Internships = () => {
    // Mock Data
    const internships = [
        { id: 1, title: 'Frontend Developer', startup: 'TechNova Solutions', domain: 'Web Dev', mode: 'Remote', deadline: '2025-01-15', status: 'Pending' },
        { id: 2, title: 'Data Scientist Intern', startup: 'GreenEarth AI', domain: 'AI/ML', mode: 'Hybrid', deadline: '2025-02-01', status: 'Approved' },
        { id: 3, title: 'DevOps Engineer', startup: 'CloudScale', domain: 'Cloud', mode: 'On-site', deadline: '2025-01-20', status: 'Rejected' },
        { id: 4, title: 'Marketing Intern', startup: 'EduTech Pro', domain: 'Marketing', mode: 'Remote', deadline: '2025-03-10', status: 'Approved' },
        { id: 5, title: 'UI/UX Designer', startup: 'FinFuture', domain: 'Design', mode: 'Remote', deadline: '2025-01-25', status: 'Pending' },
    ];

    return (
        <div className="space-y-6 animate-fade-in bg-[#F6F2ED] p-12 min-h-screen">

            {/* Filters & Actions */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E7E2DB] flex flex-col sm:flex-row gap-4 justify-between items-center">

                {/* Filters */}
                <div className="flex gap-4 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    {['Startup', 'Domain', 'Status'].map(label => (
                        <button
                            key={label}
                            className="flex items-center gap-2 px-4 py-2 bg-[#F6F2ED] border border-[#E7E2DB] rounded-lg text-sm font-medium text-gray-600 hover:bg-white transition whitespace-nowrap"
                        >
                            <Filter className="w-4 h-4" />
                            Filter by {label}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search internships..."
                        className="w-full pl-9 pr-4 py-2 bg-[#fffff] border border-[#E7E2DB] rounded-lg text-sm outline-none focus:border-[#F36B7F]"
                    />
                </div>
            </div>

            {/* Internships Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E7E2DB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">

                        <thead>
                            <tr className="bg-[#fffff] text-gray-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-bold">Internship Title</th>
                                <th className="px-6 py-4 font-bold">Startup</th>
                                <th className="px-6 py-4 font-bold">Domain</th>
                                <th className="px-6 py-4 font-bold">Mode</th>
                                <th className="px-6 py-4 font-bold">Deadline</th>
                                <th className="px-6 py-4 font-bold">Status</th>
                                <th className="px-6 py-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#E7E2DB]">
                            {internships.map((item) => (
                                <tr key={item.id} className="hover:bg-[#F6F2ED] transition">
                                    <td className="px-6 py-4">
                                        <span className="font-medium text-gray-900 block">
                                            {item.title}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {item.startup}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="px-2.5 py-0.5 bg-[#F6F2ED] border border-[#E7E2DB] rounded text-xs font-medium text-gray-600">
                                            {item.domain}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-gray-600 text-sm">
                                        {item.mode}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600 text-sm">
                                        {item.deadline}
                                    </td>

                                    {/* Status */}
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border
                        ${item.status === 'Approved'
                                                    ? 'bg-[#F36B7F] text-white border-[#F36B7F]'
                                                    : item.status === 'Rejected'
                                                        ? 'bg-[#E7E2DB] text-gray-700 border-[#E7E2DB]'
                                                        : 'bg-[#FADADD] text-[#F36B7F] border-[#F36B7F]/30'
                                                }`}
                                        >
                                            {item.status === 'Approved' && <CheckCircle className="w-3 h-3" />}
                                            {item.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                                            {item.status === 'Pending' && <Clock className="w-3 h-3" />}
                                            {item.status}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                className="p-1.5 hover:bg-[#F6F2ED] rounded text-gray-400 hover:text-[#F36B7F] transition"
                                                title="View"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="p-1.5 hover:bg-[#FADADD] rounded text-gray-400 hover:text-[#F36B7F] transition"
                                                title="Approve"
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="p-1.5 hover:bg-[#E7E2DB] rounded text-gray-400 hover:text-gray-700 transition"
                                                title="Reject"
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    );
};

export default Internships;
