import React, { useEffect } from 'react';
import { Head, router } from '@inertiajs/react';

export default function Dashboard() {
    useEffect(() => {
        // Redirect to the main dashboard controller which handles role-based routing
        router.get(route('dashboard'));
    }, []);

    return (
        <>
            <Head title="Loading Dashboard..." />
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">⏳</div>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Loading your dashboard...
                    </p>
                </div>
            </div>
        </>
    );
}
