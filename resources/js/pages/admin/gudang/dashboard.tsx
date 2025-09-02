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
    created_at: string;
    employee: Employee;
}

interface Props {
    stats: {
        todayRequested: number;
        todayPickedUp: number;
        pendingCount: number;
        readyCount: number;
    };
    pendingRequests: GallonRequest[];
    readyForPickup: GallonRequest[];
    [key: string]: unknown;
}

export default function AdminGudangDashboard({ stats, pendingRequests, readyForPickup }: Props) {
    const handleVerifyAvailability = (requestId: number) => {
        router.put(route('gallon-requests.update', requestId), {}, {
            preserveState: true,
            onSuccess: () => {
                // Success message handled by backend
            }
        });
    };

    const getStatusBadge = (status: string) => {
        const statusConfig = {
            pending: { color: 'bg-yellow-100 text-yellow-800', text: 'Pending' },
            ready_for_pickup: { color: 'bg-blue-100 text-blue-800', text: 'Ready for Pickup' },
            completed: { color: 'bg-green-100 text-green-800', text: 'Completed' },
        };
        
        const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
        
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
                {config.text}
            </span>
        );
    };

    return (
        <AppShell variant="sidebar">
            <Head title="Warehouse Dashboard" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        🏪 Warehouse Management Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Monitor daily requests and verify stock availability for gallon distribution
                    </p>
                </div>

                {/* Daily Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today Requested</p>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.todayRequested}
                                </p>
                            </div>
                            <div className="text-4xl">📥</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons requested today</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Today Picked Up</p>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                                    {stats.todayPickedUp}
                                </p>
                            </div>
                            <div className="text-4xl">📤</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">gallons distributed today</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Requests</p>
                                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                                    {stats.pendingCount}
                                </p>
                            </div>
                            <div className="text-4xl">⏳</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">awaiting verification</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Ready for Pickup</p>
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                                    {stats.readyCount}
                                </p>
                            </div>
                            <div className="text-4xl">✅</div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">verified and ready</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Pending Requests */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                            <span className="text-2xl mr-2">⏳</span>
                            Pending Verification ({stats.pendingCount})
                        </h3>
                        
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {pendingRequests.length > 0 ? (
                                pendingRequests.map((request) => (
                                    <div key={request.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                                    <span className="text-2xl">👤</span>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                                                        {request.employee.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {request.employee.employee_id} • {request.employee.department}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                    {request.quantity} 💧
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {request.employee.grade}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                {getStatusBadge(request.status)}
                                                <span className="text-sm text-gray-500">
                                                    {new Date(request.created_at).toLocaleDateString()} at {new Date(request.created_at).toLocaleTimeString()}
                                                </span>
                                            </div>
                                            <Button
                                                onClick={() => handleVerifyAvailability(request.id)}
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-700"
                                            >
                                                ✅ Verify Stock
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <div className="text-4xl mb-4">🎉</div>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        All caught up! No pending verifications.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Ready for Pickup */}
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
                            <span className="text-2xl mr-2">📦</span>
                            Ready for Pickup ({stats.readyCount})
                        </h3>
                        
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {readyForPickup.length > 0 ? (
                                readyForPickup.map((request) => (
                                    <div key={request.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                                                    <span className="text-2xl">👤</span>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-900 dark:text-gray-100">
                                                        {request.employee.name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {request.employee.employee_id} • {request.employee.department}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-bold text-green-600 dark:text-green-400">
                                                    {request.quantity} 💧
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {request.employee.grade}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                {getStatusBadge(request.status)}
                                                <span className="text-sm text-gray-500">
                                                    Ready since {new Date(request.created_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <div className="text-4xl mb-4">📭</div>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        No gallons ready for pickup
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Process Information */}
                <div className="mt-8 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
                    <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-4">
                        🔄 Warehouse Process Flow
                    </h3>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-start space-x-3">
                            <span className="text-2xl">1️⃣</span>
                            <div>
                                <p className="font-semibold text-yellow-900 dark:text-yellow-100">
                                    Receive Request
                                </p>
                                <p className="text-yellow-800 dark:text-yellow-200">
                                    Employee submits gallon request through the system
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <span className="text-2xl">2️⃣</span>
                            <div>
                                <p className="font-semibold text-yellow-900 dark:text-yellow-100">
                                    Verify Stock
                                </p>
                                <p className="text-yellow-800 dark:text-yellow-200">
                                    Check availability and click "Verify Stock" button
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <span className="text-2xl">3️⃣</span>
                            <div>
                                <p className="font-semibold text-yellow-900 dark:text-yellow-100">
                                    Ready for Pickup
                                </p>
                                <p className="text-yellow-800 dark:text-yellow-200">
                                    Employee can now collect their gallons
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}