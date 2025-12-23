import React from 'react';
import { Search, User } from 'lucide-react';

const Students = () => {
    // Mock Data
    const students = [
        { id: 1, name: 'Parvez Musharaf', regNo: 'R211005', dept: 'CSE', year: '4th', apps: 5 },
        { id: 2, name: 'Abrar Ul Haq', regNo: 'R211002', dept: 'IT', year: '3rd', apps: 3 },
        { id: 3, name: 'Mohamed Anis', regNo: 'R211025', dept: 'ECE', year: '4th', apps: 8 },
        { id: 4, name: 'Sarah Khan', regNo: 'R211045', dept: 'CSE', year: '2nd', apps: 1 },
        { id: 5, name: 'John Doe', regNo: 'R211055', dept: 'Mechanical', year: '4th', apps: 0 },
    ];

    return (
        <div className="space-y-6 animate-fade-in bg-[#F6F2ED] p-8 min-h-screen">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">
                    Students Directory
                </h2>

                <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by name or reg no..."
                        className="w-full pl-9 pr-4 py-2 bg-white border border-[#E7E2DB] rounded-lg text-sm
                                   focus:ring-2 focus:ring-[#FADADD] focus:border-[#F36B7F]
                                   outline-none transition-all shadow-sm"
                    />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-[#E7E2DB] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#fffff] text-gray-600 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Student Name</th>
                                <th className="px-6 py-4 font-semibold">Register Number</th>
                                <th className="px-6 py-4 font-semibold">Department</th>
                                <th className="px-6 py-4 font-semibold">Year</th>
                                <th className="px-6 py-4 font-semibold text-center">Applications</th>
                                <th className="px-6 py-4 font-semibold text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#E7E2DB]">
                            {students.map((student) => (
                                <tr
                                    key={student.id}
                                    className="hover:bg-[#F6F2ED] transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#FADADD] flex items-center justify-center
                                                            text-[#F36B7F] font-bold text-xs">
                                                {student.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-gray-900">
                                                {student.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-gray-600 font-mono text-sm">
                                        {student.regNo}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {student.dept}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {student.year} Year
                                    </td>

                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center justify-center w-6 h-6
                                                         bg-[#F2B8C6] rounded-full text-xs font-medium text-gray-700">
                                            {student.apps}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <button
                                            className="flex items-center gap-2 ml-auto px-3 py-1.5
                                                       border border-[#E7E2DB] rounded-lg text-xs font-medium
                                                       text-[#F36B7F] hover:bg-[#FADADD] transition-colors"
                                        >
                                            <User className="w-3 h-3" />
                                            Profile
                                        </button>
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

export default Students;
