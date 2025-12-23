import React from 'react';
import {
    Building2,
    Briefcase,
    Users,
    Clock,
    ArrowUpRight,
    Eye
} from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const Dashboard = () => {
    // Mock Data for KPI Cards
    const kpiData = [
        { title: 'Total Startups', value: '124', change: '+12%', icon: Building2 },
        { title: 'Active Internships', value: '45', change: '+5%', icon: Briefcase },
        { title: 'Total Applications', value: '1,284', change: '+18%', icon: Users },
        { title: 'Pending Approvals', value: '12', change: '-2%', icon: Clock },
    ];

    // Mock Data for Line Chart
    const applicationTrends = [
        { name: 'Jan', apps: 65 },
        { name: 'Feb', apps: 59 },
        { name: 'Mar', apps: 80 },
        { name: 'Apr', apps: 81 },
        { name: 'May', apps: 56 },
        { name: 'Jun', apps: 120 },
        { name: 'Jul', apps: 150 },
    ];

    // Mock Data for Donut Chart
    const internshipStatus = [
        { name: 'Open', value: 35 },
        { name: 'Closed', value: 15 },
    ];

    const COLORS = ['#F36B7F', '#F6F2ED'];

    // Mock Data for Recent Internships
    const recentInternships = [
        { id: 1, startup: 'TechNova Solutions', title: 'Frontend Developer', domain: 'Web Dev', status: 'Open', apps: 45 },
        { id: 2, startup: 'GreenEarth AI', title: 'Data Scientist Intern', domain: 'AI/ML', status: 'Closed', apps: 120 },
        { id: 3, startup: 'CloudScale', title: 'DevOps Engineer', domain: 'Cloud', status: 'Open', apps: 28 },
        { id: 4, startup: 'FinFuture', title: 'Financial Analyst', domain: 'Finance', status: 'Open', apps: 32 },
        { id: 5, startup: 'EduTech Pro', title: 'Content Writer', domain: 'Marketing', status: 'Pending', apps: 15 },
    ];

    return (
        <div className="space-y-8 animate-fade-in bg-[#F6F2ED] p-8 min-h-screen">

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiData.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-[#E7E2DB] hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">{item.title}</p>
                                <h3 className="text-3xl font-bold text-gray-800 mt-2">{item.value}</h3>
                            </div>

                            <div className="p-3 rounded-xl bg-[rgba(243,107,127,0.15)]">
                                <div className="p-2 rounded-lg bg-[#F36B7F]">
                                    <item.icon className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center text-sm">
                            <span
                                className={`flex items-center font-medium ${item.change.startsWith('+') ? 'text-[#F36B7F]' : 'text-red-500'
                                    }`}
                            >
                                <ArrowUpRight
                                    className={`w-4 h-4 mr-1 ${item.change.startsWith('-') ? 'rotate-90' : ''
                                        }`}
                                />
                                {item.change}
                            </span>
                            <span className="text-gray-400 ml-2">vs last month</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Line Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-[#E7E2DB]">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Application Trends
                    </h3>

                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={applicationTrends}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7E2DB" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF' }} />
                                <Tooltip />

                                <Line
                                    type="monotone"
                                    dataKey="apps"
                                    stroke="#F36B7F"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#F36B7F', stroke: '#fff', strokeWidth: 2 }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Donut Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#E7E2DB]">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Internship Status
                    </h3>

                    <div className="h-72 w-full flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={internshipStatus}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {internshipStatus.map((_, index) => (
                                        <Cell key={index} fill={COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-gray-800">50</span>
                            <span className="text-sm text-gray-500">Total</span>
                        </div>
                    </div>

                    <div className="flex justify-center gap-6 mt-4">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-[#F36B7F]" />
                            <span className="text-sm text-gray-600">Open</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-[#F6F2ED]" />
                            <span className="text-sm text-gray-600">Closed</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E7E2DB] overflow-hidden">
                <div className="p-6 border-b border-[#E7E2DB] flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">
                        Recent Internship Postings
                    </h3>
                    <button className="text-sm font-medium text-[#F36B7F] hover:opacity-80">
                        View All
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#fffff] text-gray-500 text-xs uppercase">
                                <th className="px-6 py-4">Startup Name</th>
                                <th className="px-6 py-4">Internship Title</th>
                                <th className="px-6 py-4">Domain</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-center">Applications</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#E7E2DB]">
                            {recentInternships.map((internship) => (
                                <tr key={internship.id} className="hover:bg-[#FFB2BD]">
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        {internship.startup}
                                    </td>
                                    <td className="px-6 py-4 text-gray-700">
                                        {internship.title}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 bg-[#F6F2ED] rounded-full text-xs font-medium text-gray-600">
                                            {internship.domain}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${internship.status === 'Open'
                                                ? 'bg-[rgba(243,107,127,0.15)] text-[#F36B7F]'
                                                : internship.status === 'Closed'
                                                    ? 'bg-[#F6F2ED] text-gray-700'
                                                    : 'bg-yellow-100 text-yellow-800'
                                                }`}
                                        >
                                            {internship.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center font-medium">
                                        {internship.apps}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 rounded-full text-[#F36B7F] hover:bg-[rgba(255, 255, 255, 0.15)]">
                                            <Eye className="w-4 h-4" />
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

export default Dashboard;
