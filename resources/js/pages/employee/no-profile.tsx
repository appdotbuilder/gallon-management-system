import React from 'react';
import { Head } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    message: string;
    [key: string]: unknown;
}

export default function NoProfile({ message }: Props) {
    return (
        <AppShell variant="sidebar">
            <Head title="Profile Setup Required" />
            
            <div className="min-h-screen flex items-center justify-center p-6">
                <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <div className="text-6xl mb-6">⚠️</div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                        Profile Setup Required
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {message}
                    </p>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                            💡 Your HR department needs to create your employee profile before you can access the water gallon system.
                        </p>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}