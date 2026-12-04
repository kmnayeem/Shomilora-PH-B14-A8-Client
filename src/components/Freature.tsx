"use client";

import Link from "next/link";
import {
    BookOpen,
    HeartHandshake,
    Recycle,
    Snowflake,
    Stethoscope,
    Trees,
    Utensils,
} from "lucide-react";

const features = [
    {
        title: "Donation",
        slug: "donation",
        description:
            "Contribute essentials and resources to help vulnerable families in your neighborhood.",
        icon: HeartHandshake,
        iconColor: "text-teal-600 dark:text-teal-400",
        iconBg: "bg-teal-50 dark:bg-teal-900/30",
    },
    {
        title: "Food Donation",
        slug: "food-drive",
        description:
            "Join local meal distributions and dry-ration drives to fight hunger in your community.",
        icon: Utensils,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        iconBg: "bg-emerald-50 dark:bg-emerald-900/30",
    },
    {
        title: "Medical Support",
        slug: "health-camp",
        description:
            "Support free health checkups, blood donation camps, and essential medicine outreach.",
        icon: Stethoscope,
        iconColor: "text-rose-600 dark:text-rose-400",
        iconBg: "bg-rose-50 dark:bg-rose-900/30",
    },
    {
        title: "Cleanup",
        slug: "cleanup",
        description:
            "Volunteer for street, park, and river cleanup initiatives to keep shared spaces healthy.",
        icon: Recycle,
        iconColor: "text-cyan-600 dark:text-cyan-400",
        iconBg: "bg-cyan-50 dark:bg-cyan-900/30",
    },
    {
        title: "Plantation",
        slug: "plantation",
        description:
            "Plant trees and restore green spaces across neighborhoods for a cleaner future.",
        icon: Trees,
        iconColor: "text-green-600 dark:text-green-400",
        iconBg: "bg-green-50 dark:bg-green-900/30",
    },
    {
        title: "Winter Relief",
        slug: "winter-relief",
        description:
            "Distribute blankets and warm clothing to protect people in need during cold weather.",
        icon: Snowflake,
        iconColor: "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-50 dark:bg-indigo-900/30",
    },
    {
        title: "Education",
        slug: "education",
        description:
            "Organize book drives, tutoring sessions, and school supply kits for children.",
        icon: BookOpen,
        iconColor: "text-amber-600 dark:text-amber-400",
        iconBg: "bg-amber-50 dark:bg-amber-900/30",
    },
];

const Feature = () => {
    return (
        <section className="relative overflow-hidden bg-slate-50 px-4 py-14 transition-colors duration-300 dark:bg-slate-950 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto w-full max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-teal-600 dark:text-teal-400 sm:text-xs">
                        Core Causes
                    </span>

                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl lg:text-4xl">
                        How You Can Help Your Community
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
                        Explore seven impactful areas where citizens come
                        together to organize and join local social development
                        drives.
                    </p>
                </div>

                {/* 7-Feature Responsive Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <Link
                                key={feature.title}
                                href={`/category/${feature.slug}`}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-800"
                            >
                                {/* Icon */}
                                <div
                                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${feature.iconBg}`}
                                >
                                    <Icon
                                        size={22}
                                        strokeWidth={1.8}
                                        className={feature.iconColor}
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="mb-2 text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#159b7d] dark:text-white dark:group-hover:text-teal-300">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[13px]">
                                    {feature.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Feature;
