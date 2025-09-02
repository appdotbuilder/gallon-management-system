import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="AquaFlow - Water Gallon Management System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-gradient-to-br from-blue-50 to-cyan-50 p-6 text-slate-800 lg:justify-center lg:p-8 dark:from-slate-900 dark:to-slate-800 dark:text-slate-100">
                <header className="mb-8 w-full max-w-4xl">
                    <nav className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
                                <span className="text-xl">💧</span>
                            </div>
                            <h2 className="text-xl font-bold text-blue-900 dark:text-blue-100">AquaFlow</h2>
                        </div>
                        <div className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="rounded-lg border border-blue-300 px-5 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-900/20"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <main className="w-full max-w-6xl">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <div className="mb-6">
                            <span className="text-6xl mb-4 block">💧</span>
                            <h1 className="text-5xl font-bold text-blue-900 dark:text-blue-100 mb-6">
                                AquaFlow
                            </h1>
                            <p className="text-xl text-blue-800 dark:text-blue-200 mb-8 max-w-2xl mx-auto">
                                Enterprise Water Gallon Request & Distribution Management System
                            </p>
                        </div>
                        
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                                <div className="text-3xl mb-3">👥</div>
                                <h3 className="font-semibold text-lg mb-2">Employee Portal</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Request gallons, check quota, and verify pickups
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                                <div className="text-3xl mb-3">🏢</div>
                                <h3 className="font-semibold text-lg mb-2">HR Management</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Manage employees and grade-based quotas
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                                <div className="text-3xl mb-3">🏪</div>
                                <h3 className="font-semibold text-lg mb-2">Warehouse Admin</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Verify availability and manage stock requests
                                </p>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                                <div className="text-3xl mb-3">📊</div>
                                <h3 className="font-semibold text-lg mb-2">Administration</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Generate reports and track distribution
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-blue-900 dark:text-blue-100">
                                🎯 Smart Quota Management
                            </h3>
                            <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Grade-based monthly quotas (G7-G13)
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Automatic monthly quota reset
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Real-time remaining quota tracking
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Quota validation on requests
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold mb-6 text-blue-900 dark:text-blue-100">
                                🔄 Complete Workflow
                            </h3>
                            <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                                    Employee gallon requests
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                                    Warehouse availability verification
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                    Pickup confirmation system
                                </li>
                                <li className="flex items-center">
                                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                                    Complete audit trail
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Admin Roles Section */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg mb-16">
                        <h3 className="text-2xl font-bold mb-8 text-center text-blue-900 dark:text-blue-100">
                            🔐 Role-Based Access Control
                        </h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="text-4xl mb-4">👨‍💼</div>
                                <h4 className="font-semibold text-lg mb-2">Admin Utama (HR)</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Complete employee management with CRUD operations and grade assignments
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-4">🏪</div>
                                <h4 className="font-semibold text-lg mb-2">Admin Gudang</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Daily summaries, request verification, and stock availability management
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl mb-4">📋</div>
                                <h4 className="font-semibold text-lg mb-2">Admin Administrasi</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Comprehensive reporting, daily exports, and transaction history
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="text-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-12 text-white">
                        <h3 className="text-3xl font-bold mb-4">Ready to Streamline Your Water Management?</h3>
                        <p className="text-xl mb-8 opacity-90">
                            Join thousands of companies using AquaFlow for efficient gallon distribution
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            {!auth.user ? (
                                <>
                                    <Link
                                        href={route('register')}
                                        className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                                    >
                                        Get Started Today
                                    </Link>
                                    <Link
                                        href={route('login')}
                                        className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                </>
                            ) : (
                                <Link
                                    href={route('dashboard')}
                                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                                >
                                    Access Your Dashboard
                                </Link>
                            )}
                        </div>
                    </div>

                    <footer className="mt-16 text-center text-sm text-slate-600 dark:text-slate-400">
                        <p>© 2024 AquaFlow. Built with ❤️ for enterprise water management.</p>
                    </footer>
                </main>
            </div>
        </>
    );
}