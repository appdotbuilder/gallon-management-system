import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    status: string;
    created_at: string;
}

interface GradeDistribution {
    grade: string;
    count: number;
}

interface Props {
    stats: {
        totalEmployees: number;
        activeEmployees: number;
        inactiveEmployees: number;
    };
    gradeDistribution: GradeDistribution[];
    recentEmployees: Employee[];
    [key: string]: unknown;
}

export default function AdminUtamaDashboard({ stats, gradeDistribution, recentEmployees }: Props) {
    return (
        <AppShell variant="sidebar">
            <Head title="HR Dashboard" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        👨‍💼 HR Management Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Manage employee records and monitor grade-based water gallon quotas
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.totalEmployees}
                                </p>
                            </div>
                            <div className="text-4xl">👥</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">All registered employees</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                    {stats.activeEmployees}
                                </p>
                            </div>
                            <div className="text-4xl">✅</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Currently active employees</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</p>
                                <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                                    {stats.inactiveEmployees}
                                </p>
                            </div>
                            <div className="text-4xl">⏸️</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Inactive employees</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        🚀 Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href={route('employees.create')}
                            className="flex items-center justify-center space-x-2 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                        >
                            <span className="text-2xl">➕</span>
                            <span className="font-semibold">Add Employee</span>
                        </Link>

                        <Link
                            href={route('employees.index')}
                            className="flex items-center justify-center space-x-2 p-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                        >
                            <span className="text-2xl">📋</span>
                            <span className="font-semibold">Manage Employees</span>
                        </Link>

                        <Button
                            className="flex items-center justify-center space-x-2 p-4 bg-orange-600 hover:bg-orange-700 h-auto"
                            onClick={() => {
                                alert('📊 Advanced Analytics - Feature coming soon!');
                            }}
                        >
                            <span className="text-2xl">📊</span>
                            <span className="font-semibold">View Analytics</span>
                        </Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Grade Distribution */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                            🏆 Grade Distribution & Quotas
                        </h3>
                        <div className="space-y-4">
                            {gradeDistribution.map((grade) => {
                                const quotas = {
                                    'G7': 24, 'G8': 24, 'G9': 12, 'G10': 10,
                                    'G11': 7, 'G12': 7, 'G13': 7
                                };
                                const quota = quotas[grade.grade as keyof typeof quotas] || 0;
                                
                                return (
                                    <div key={grade.grade} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                                                    {grade.grade}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    Grade {grade.grade}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {quota} gallons/month quota
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                                                {grade.count}
                                            </p>
                                            <p className="text-xs text-gray-500">employees</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Recent Employees */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                📝 Recent Employees
                            </h3>
                            <Link
                                href={route('employees.index')}
                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                                View all →
                            </Link>
                        </div>
                        
                        <div className="space-y-3">
                            {recentEmployees.length > 0 ? (
                                recentEmployees.slice(0, 5).map((employee) => (
                                    <div key={employee.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                                {employee.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                                    {employee.name}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {employee.employee_id} • {employee.department}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                                employee.status === 'active' 
                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                            }`}>
                                                {employee.status}
                                            </span>
                                            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">
                                                {employee.grade}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <div className="text-4xl mb-4">👥</div>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        No employees registered yet
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quota Information */}
                <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                    <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
                        💧 Monthly Quota System
                    </h3>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div className="bg-white dark:bg-blue-800/30 rounded-lg p-3">
                            <p className="font-semibold text-blue-900 dark:text-blue-100">G7 & G8</p>
                            <p className="text-blue-800 dark:text-blue-200">24 gallons/month</p>
                        </div>
                        <div className="bg-white dark:bg-blue-800/30 rounded-lg p-3">
                            <p className="font-semibold text-blue-900 dark:text-blue-100">G9</p>
                            <p className="text-blue-800 dark:text-blue-200">12 gallons/month</p>
                        </div>
                        <div className="bg-white dark:bg-blue-800/30 rounded-lg p-3">
                            <p className="font-semibold text-blue-900 dark:text-blue-100">G10</p>
                            <p className="text-blue-800 dark:text-blue-200">10 gallons/month</p>
                        </div>
                        <div className="bg-white dark:bg-blue-800/30 rounded-lg p-3">
                            <p className="font-semibold text-blue-900 dark:text-blue-100">G11-G13</p>
                            <p className="text-blue-800 dark:text-blue-200">7 gallons/month</p>
                        </div>
                    </div>
                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-4">
                        ℹ️ Quotas automatically reset at the beginning of each month
                    </p>
                </div>
            </div>
        </AppShell>
    );
}