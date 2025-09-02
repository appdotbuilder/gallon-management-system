import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    department: string;
    grade: string;
    location: string;
    monthly_quota: number;
    remaining_quota: number;
    status: string;
    created_at: string;
}

interface PaginatedData {
    data: Employee[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Props {
    employees: PaginatedData;
    [key: string]: unknown;
}

export default function EmployeesIndex({ employees }: Props) {
    const handleDelete = (employee: Employee) => {
        if (confirm(`Are you sure you want to delete ${employee.name}? This action cannot be undone.`)) {
            router.delete(route('employees.destroy', employee.id), {
                preserveState: true,
                onSuccess: () => {
                    // Success message handled by backend
                }
            });
        }
    };

    const getStatusBadge = (status: string) => {
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                status === 'active' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            }`}>
                {status === 'active' ? '✅ Active' : '⏸️ Inactive'}
            </span>
        );
    };

    const getGradeBadge = (grade: string) => {
        const quotas = {
            'G7': 24, 'G8': 24, 'G9': 12, 'G10': 10,
            'G11': 7, 'G12': 7, 'G13': 7
        };
        const quota = quotas[grade as keyof typeof quotas] || 0;
        
        return (
            <div className="flex items-center space-x-1">
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs font-medium">
                    {grade}
                </span>
                <span className="text-xs text-gray-500">
                    ({quota}/month)
                </span>
            </div>
        );
    };

    return (
        <AppShell variant="sidebar">
            <Head title="Employee Management" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                            👥 Employee Management
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            Manage employee records and water gallon quotas
                        </p>
                    </div>
                    <Link
                        href={route('employees.create')}
                        className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                        <span className="text-xl">➕</span>
                        <span>Add Employee</span>
                    </Link>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total</p>
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {employees.total}
                                </p>
                            </div>
                            <div className="text-3xl">👥</div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {employees.data.filter(emp => emp.status === 'active').length}
                                </p>
                            </div>
                            <div className="text-3xl">✅</div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</p>
                                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                                    {employees.data.filter(emp => emp.status === 'inactive').length}
                                </p>
                            </div>
                            <div className="text-3xl">⏸️</div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Page</p>
                                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                    {employees.current_page}/{employees.last_page}
                                </p>
                            </div>
                            <div className="text-3xl">📄</div>
                        </div>
                    </div>
                </div>

                {/* Employees Table */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Employee</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Department</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Grade</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Location</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Quota Usage</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Status</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-gray-100">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {employees.data.length > 0 ? (
                                    employees.data.map((employee) => (
                                        <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900 dark:text-gray-100">
                                                            {employee.name}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            ID: {employee.employee_id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                                                {employee.department}
                                            </td>
                                            <td className="px-6 py-4">
                                                {getGradeBadge(employee.grade)}
                                            </td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                                                {employee.location}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    <div className="flex-1">
                                                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                                            <span>{employee.remaining_quota} left</span>
                                                            <span>{employee.monthly_quota} total</span>
                                                        </div>
                                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                            <div
                                                                className="bg-blue-500 h-2 rounded-full"
                                                                style={{
                                                                    width: `${(employee.remaining_quota / employee.monthly_quota) * 100}%`
                                                                }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {getStatusBadge(employee.status)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    <Link
                                                        href={route('employees.show', employee.id)}
                                                        className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                                                    >
                                                        👁️ View
                                                    </Link>
                                                    <Link
                                                        href={route('employees.edit', employee.id)}
                                                        className="text-orange-600 hover:text-orange-700 font-medium text-sm"
                                                    >
                                                        ✏️ Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(employee)}
                                                        className="text-red-600 hover:text-red-700 font-medium text-sm"
                                                    >
                                                        🗑️ Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center">
                                            <div className="text-4xl mb-4">👥</div>
                                            <p className="text-gray-500 dark:text-gray-400 mb-4">
                                                No employees found
                                            </p>
                                            <Link
                                                href={route('employees.create')}
                                                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                                            >
                                                <span>➕</span>
                                                <span>Add First Employee</span>
                                            </Link>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {employees.last_page > 1 && (
                        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing {((employees.current_page - 1) * employees.per_page) + 1} to {Math.min(employees.current_page * employees.per_page, employees.total)} of {employees.total} results
                                </div>
                                <div className="flex items-center space-x-2">
                                    {employees.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`px-3 py-1 text-sm rounded ${
                                                link.active
                                                    ? 'bg-blue-600 text-white'
                                                    : link.url
                                                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                                            }`}
                                            preserveState
                                        >
                                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}