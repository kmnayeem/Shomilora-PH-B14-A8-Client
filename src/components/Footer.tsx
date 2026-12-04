
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import logo from '@/assets/Shomilora_Logo.png';

const Footer = () => {
    return (
        <footer className="border-t border-gray-200/80 bg-[#f8fbfa] text-gray-600 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-gray-300">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

                    {/* Brand Section */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <Image
                                src={logo}
                                alt="Shomilora Logo"
                                width={42}
                                height={42}
                                priority
                                className="rounded-xl object-cover"
                            />
                            <h1 className="text-xl font-extrabold text-[#159b7d]">
                                Shomilora
                            </h1>
                        </div>

                        <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                            A community-driven event management platform
                            empowering everyday citizens to create, join,
                            and track impactful social development drives.
                        </p>

                        <p className="mt-5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                            🌍 Nationwide Impact
                        </p>
                    </div>

                    {/* Explore Platform */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-5 dark:text-white">
                            Explore Platform
                        </h3>

                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/events" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                                    Upcoming Events
                                </Link>
                            </li>
                            <li>
                                <Link href="/add-events" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                                    Create an Event
                                </Link>
                            </li>
                            <li>
                                <Link href="/manage-events" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                                    Manage My Events
                                </Link>
                            </li>
                            <li>
                                <Link href="/joined-events" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                                    My Joined Events
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Active Causes */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-5 dark:text-white">
                            Active Causes
                        </h3>

                        <ul className="space-y-4 text-sm">
                            {[
                                'Winter Clothes & Blanket Relief',
                                'City Clean-up & Waste Segregation',
                                'Urban Tree Plantation Drives',
                                'Underprivileged Meal Service',
                                'Free Medical & Health Camps',
                            ].map((cause, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-0.5">●</span>
                                    <span>{cause}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community Section */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-5 dark:text-white">
                            Community Spirit
                        </h3>

                        <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                            Every small action counts. Connect with local
                            volunteers, turn compassion into direct community
                            aid, and be the change your city needs.
                        </p>

                        <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold dark:bg-emerald-950 dark:text-emerald-400">
                            <span>🌐</span>
                            100% Volunteer Driven
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 dark:border-gray-700">
                    <p className="text-xs text-gray-500 text-center dark:text-gray-400">
                        © {new Date().getFullYear()} Shomilora. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6 text-xs text-gray-500 dark:text-gray-400">
                        <a href="/privacy-policy" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                            Privacy Policy
                        </a>
                        <a href="/terms" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                            Terms & Conditions
                        </a>
                        <a href="/contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
