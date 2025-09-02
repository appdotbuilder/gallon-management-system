import React from 'react';
import { Head, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    location: string;
}

interface GallonRequest {
    id: number;
    employee_id: number;
    quantity: number;
    status: string;
    input_date: string;
    verified_date: string | null;
    output_date: string | null;
    created_at: string;
    employee: Employee;
}

interface Props {
    stats: {
        todayRequested: number;
        todayPickedUp: number;
        uniqueEmployeesToday: number;
        monthlyRequests: number;
        monthlyPickedUp: number;
    };
    recentTransactions: GallonRequest[];
    [key: string]: unknown;
}

export default function AdminAdministrasiDashboard({ stats, recentTransactions }: Props) {
    const handleDownloadReport = () => {
        const today = new Date().toISOString().split('T')[0];
        router.post(route('dashboard.reports.store'), {
            date: today
        });
    };

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            pending: { color: 'bg-yellow-100 text-yellow-800', text: 'Pending', icon: '⏳' },
            ready_for_pickup: { color: 'bg-blue-100 text-blue-800', text: 'Ready', icon: '📦' },
            completed: { color: 'bg-green-100 text-green-800', text: 'Completed', icon: '✅' },
        };
        
        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
        
        return (
            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
                <span>{config.icon}</span>
                <span>{config.text}</span>
            </span>
        );
    };

    const formatDateTime = (dateString: string | null) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
    };

    return (
        <AppShell variant="sidebar">
            <Head title="Administration Dashboard" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        📋 Administration Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Comprehensive reporting and transaction monitoring for water gallon distribution
                    </p>
                </div>

                {/* Daily & Monthly Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today Requested</p>
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.todayRequested}
                                </p>
                            </div>
                            <div className="text-3xl">📥</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons today</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today Picked Up</p>
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {stats.todayPickedUp}
                                </p>
                            </div>
                            <div className="text-3xl">📤</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons today</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Unique Employees</p>
                                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {stats.uniqueEmployeesToday}
                                </p>
                            </div>
                            <div className="text-3xl">👥</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">requested today</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Month Requested</p>
                                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                                    {stats.monthlyRequests}
                                </p>
                            </div>
                            <div className="text-3xl">📊</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons this month</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Month Distributed</p>
                                <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                                    {stats.monthlyPickedUp}
                                </p>
                            </div>
                            <div className="text-3xl">📦</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons this month</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        📄 Reports & Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            onClick={handleDownloadReport}
                            className="flex items-center justify-center space-x-2 p-4 bg-green-600 hover:bg-green-700 h-auto"
                        >
                            <span className="text-2xl">⬇️</span>
                            <div className="text-left">
                                <p className="font-semibold">Download Daily Report</p>
                                <p className="text-sm opacity-90">Export today's transactions</p>
                            </div>
                        </Button>

                        <Button
                            className="flex items-center justify-center space-x-2 p-4 bg-blue-600 hover:bg-blue-700 h-auto"
                            onClick={() => {
                                alert('📊 Monthly Analytics - Feature coming soon!');
                            }}
                        >
                            <span className="text-2xl">📊</span>
                            <div className="text-left">
                                <p className="font-semibold">Monthly Analytics</p>
                                <p className="text-sm opacity-90">View detailed statistics</p>
                            </div>
                        </Button>

                        <Button
                            className="flex items-center justify-center space-x-2 p-4 bg-purple-600 hover:bg-purple-700 h-auto"
                            onClick={() => {
                                alert('📈 Usage Trends - Feature coming soon!');
                            }}
                        >
                            <span className="text-2xl">📈</span>
                            <div className="text-left">
                                <p className="font-semibold">Usage Trends</p>
                                <p className="text-sm opacity-90">Analyze consumption patterns</p>
                            </div>
                        </Button>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            📋 Recent Transactions
                        </h3>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                router.reload();
                            }}
                        >
                            🔄 Refresh
                        </Button>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Employee</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Department</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Grade</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Location</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Quantity</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Input Date</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Verified Date</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Output Date</th>
                                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-gray-100">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {recentTransactions.length > 0 ? (
                                    recentTransactions.map((transaction) => (
                                        <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                                                            {transaction.employee.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900 dark:text-gray-100">
                                                            {transaction.employee.name}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {transaction.employee.employee_id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                                                {transaction.employee.department}
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs font-medium">
                                                    {transaction.employee.grade}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                                                {transaction.employee.location}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center space-x-1">
                                                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                                                        {transaction.quantity}
                                                    </span>
                                                    <span className="text-lg">💧</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-gray-700 dark:text-gray-300 text-xs">
                                                {formatDateTime(transaction.input_date)}
                                            </td>
                                            <td className="px-4 py-3 text-gray-700 dark:text-gray-300 text-xs">
                                                {formatDateTime(transaction.verified_date)}
                                            </td>
                                            <td className="px-4 py-3 text-gray-700 dark:text-gray-300 text-xs">
                                                {formatDateTime(transaction.output_date)}
                                            </td>
                                            <td className="px-4 py-3">
                                                {getStatusBadge(transaction.status)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={9} className="px-4 py-12 text-center">
                                            <div className="text-4xl mb-4">📋</div>
                                            <p className="text-gray-500 dark:text-gray-400">
                                                No transactions found
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Summary Information */}
                <div className="mt-8 bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                    <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-4">
                        📈 System Performance Overview
                    </h3>
                    <div className="grid md:grid-cols-3 gap-6 text-sm">
                        <div>
                            <p className="font-semibold text-green-900 dark:text-green-100 mb-2">Daily Operations</p>
                            <ul className="space-y-1 text-green-800 dark:text-green-200">
                                <li>• {stats.todayRequested} gallons requested today</li>
                                <li>• {stats.todayPickedUp} gallons distributed today</li>
                                <li>• {stats.uniqueEmployeesToday} unique employees served</li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-green-900 dark:text-green-100 mb-2">Monthly Progress</p>
                            <ul className="space-y-1 text-green-800 dark:text-green-200">
                                <li>• {stats.monthlyRequests} total gallons requested</li>
                                <li>• {stats.monthlyPickedUp} total gallons distributed</li>
                                <li>• {stats.monthlyRequests - stats.monthlyPickedUp} gallons pending pickup</li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-green-900 dark:text-green-100 mb-2">System Health</p>
                            <ul className="space-y-1 text-green-800 dark:text-green-200">
                                <li>• Real-time quota tracking ✅</li>
                                <li>• Automated monthly resets ✅</li>
                                <li>• Complete audit trail ✅</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}