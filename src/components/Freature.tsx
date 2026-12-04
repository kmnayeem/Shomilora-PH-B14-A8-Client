
"use client";

import {
    UsersRound,
    CalendarCheck,
    ShieldCheck,
    Compass,
} from "lucide-react";

const features = [
    {
        title: "Community-Led Drives",
        description:
            "Every citizen can organize cleanups, winter drives, and food distributions in their local area in minutes.",
        icon: UsersRound,
        iconColor: "text-teal-600 dark:text-teal-400",
        iconBg: "bg-teal-50 dark:bg-teal-900/30",
    },
    {
        title: "One-Click Participation",
        description:
            "Join verified social initiatives with a single click and coordinate directly with local volunteer leaders.",
        icon: CalendarCheck,
        iconColor: "text-indigo-600 dark:text-indigo-400",
        iconBg: "bg-indigo-50 dark:bg-indigo-900/30",
    },
    {
        title: "Creator Controls",
        description:
            "Manage, update, and track participation for your own initiatives with built-in creator authorization.",
        icon: ShieldCheck,
        iconColor: "text-emerald-600 dark:text-emerald-400",
        iconBg: "bg-emerald-50 dark:bg-emerald-900/30",
    },
    {
        title: "Upcoming Only Discovery",
        description:
            "Strict future-date filters guarantee you will always discover upcoming active initiatives that need volunteers.",
        icon: Compass,
        iconColor: "text-orange-600 dark:text-orange-400",
        iconBg: "bg-orange-50 dark:bg-orange-900/30",
    },
];

const Feature = () => {
    return (
        <section className="relative overflow-hidden bg-slate-50 px-4 py-14 transition-colors duration-300 dark:bg-slate-950 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

            {/* Main Container */}
            <div className="mx-auto w-full max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">

                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-[1.5px] text-teal-600 dark:text-teal-400 sm:text-xs">
                        Platform Features
                    </span>

                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl lg:text-4xl">
                        Built for Grassroots Action
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
                        A frictionless platform connecting compassionate citizens
                        with direct local community initiatives.
                    </p>

                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-teal-800 sm:p-6"
                            >

                                {/* Icon */}
                                <div
                                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-lg ${feature.iconBg}`}
                                >
                                    <Icon
                                        size={20}
                                        strokeWidth={1.8}
                                        className={feature.iconColor}
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="mb-2 text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-[15px]">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-xs leading-[1.7] text-slate-500 dark:text-slate-400 sm:text-[13px]">
                                    {feature.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
};

export default Feature;
