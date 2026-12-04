import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import logo from '@/assets/Shomilora_Logo.png';

const Footer = () => {
    return (
        <footer className="border-t border-border bg-card text-foreground transition-colors duration-300">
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
                            <h1 className="text-xl font-extrabold text-primary">
                                Shomilora
                            </h1>
                        </div>

                        <p className="text-sm leading-7 text-foreground">
                            A community-driven event management platform
                            empowering everyday citizens to create, join,
                            and track impactful social development drives.
                        </p>

                        <p className="mt-5 text-sm font-medium text-primary">
                            🌍 Nationwide Impact
                        </p>
                    </div>

                    {/* Explore Platform */}
                    <div>
                        <h3 className="text-sm font-bold text-heading uppercase tracking-wider mb-5">
                            Explore Platform
                        </h3>

                        <ul className="space-y-4 text-sm">
                            <li>
                                <Link href="/events" className="hover:text-primary transition">
                                    Upcoming Events
                                </Link>
                            </li>
                            <li>
                                <Link href="/add-events" className="hover:text-primary transition">
                                    Create an Event
                                </Link>
                            </li>
                            <li>
                                <Link href="/manage-events" className="hover:text-primary transition">
                                    Manage My Events
                                </Link>
                            </li>
                            <li>
                                <Link href="/joined-events" className="hover:text-primary transition">
                                    My Joined Events
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Active Causes */}
                    <div>
                        <h3 className="text-sm font-bold text-heading uppercase tracking-wider mb-5">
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
                                    <span className="text-primary mt-0.5">●</span>
                                    <span>{cause}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community Section */}
                    <div>
                        <h3 className="text-sm font-bold text-heading uppercase tracking-wider mb-5">
                            Community Spirit
                        </h3>

                        <p className="text-sm leading-7 text-foreground">
                            Every small action counts. Connect with local
                            volunteers, turn compassion into direct community
                            aid, and be the change your city needs.
                        </p>

                        <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-secondary text-primary text-xs font-semibold">
                            <span>🌐</span>
                            100% Volunteer Driven
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-border mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-foreground text-center">
                        © {new Date().getFullYear()} Shomilora. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6 text-xs text-foreground">
                        <a href="/privacy-policy" className="hover:text-primary transition">
                            Privacy Policy
                        </a>
                        <a href="/terms" className="hover:text-primary transition">
                            Terms & Conditions
                        </a>
                        <a href="/contact" className="hover:text-primary transition">
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
