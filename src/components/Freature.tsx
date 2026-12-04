"use client";

import Link from "next/link";
import {
    ArrowRight,
    CalendarPlus,
    ChartNoAxesCombined,
    HeartHandshake,
    MapPin,
    ShieldCheck,
    Sparkles,
    Users,
} from "lucide-react";

const bentoFeatures = [
    {
        title: "Create Events",
        description:
            "Organize and publish community service events. Bring people together to make a positive difference.",
        icon: CalendarPlus,
        tag: "Organize",
        span: "lg:col-span-2",
        cardBg: "bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60 dark:from-emerald-950/30 dark:via-slate-900 dark:to-teal-950/25",
        iconWrap:
            "bg-emerald-100/90 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-900/40 dark:text-emerald-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-emerald-100/70 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    },
    {
        title: "Join Events",
        description:
            "Discover upcoming social initiatives and participate in meaningful community activities.",
        icon: Users,
        tag: "Participate",
        span: "lg:col-span-1",
        cardBg: "bg-white dark:bg-slate-900",
        iconWrap:
            "bg-teal-100/80 text-teal-700 group-hover:bg-teal-600 group-hover:text-white dark:bg-teal-900/40 dark:text-teal-300 dark:group-hover:bg-teal-500 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
    },
    {
        title: "Community Support",
        description:
            "Support people in need through food donations, winter relief, medical assistance, and charity campaigns.",
        icon: HeartHandshake,
        tag: "Support",
        span: "lg:col-span-1",
        cardBg: "bg-[#f4faf7] dark:bg-slate-900/90",
        iconWrap:
            "bg-green-100/90 text-green-700 group-hover:bg-green-600 group-hover:text-white dark:bg-green-900/40 dark:text-green-300 dark:group-hover:bg-green-500 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-green-100/70 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    },
    {
        title: "Local Opportunities",
        description:
            "Discover social development events and volunteering opportunities in your local community.",
        icon: MapPin,
        tag: "Nearby",
        span: "lg:col-span-1",
        cardBg: "bg-[#f6fbf9] dark:bg-slate-900/90",
        iconWrap:
            "bg-cyan-100/80 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white dark:bg-cyan-900/40 dark:text-cyan-300 dark:group-hover:bg-cyan-500 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
    },
    {
        title: "Track Your Impact",
        description:
            "Keep track of your joined events and manage your community participation in one place.",
        icon: ChartNoAxesCombined,
        tag: "Impact",
        span: "lg:col-span-1",
        cardBg: "bg-white dark:bg-slate-900",
        iconWrap:
            "bg-amber-100/80 text-amber-700 group-hover:bg-amber-500 group-hover:text-white dark:bg-amber-900/40 dark:text-amber-300 dark:group-hover:bg-amber-400 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    },
    {
        title: "Secure Platform",
        description:
            "Enjoy a secure experience with authentication and protected event management.",
        icon: ShieldCheck,
        tag: "Trusted",
        span: "lg:col-span-2",
        cardBg: "bg-gradient-to-br from-teal-50/75 via-white to-emerald-50/75 dark:from-teal-950/30 dark:via-slate-900 dark:to-emerald-950/25",
        iconWrap:
            "bg-indigo-100/80 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-900/40 dark:text-indigo-300 dark:group-hover:bg-indigo-500 dark:group-hover:text-slate-950",
        badgeClass:
            "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
    },
];

const Feature = () => {
    return (
        <section className="relative overflow-hidden bg-[#f7faf8] px-4 py-16 transition-colors duration-300 dark:bg-slate-950 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            {/* Subtle Ambient Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-emerald-200/35 blur-[120px] dark:bg-teal-900/20"
            />

            <div className="mx-auto w-full max-w-7xl">
                {/* Section Header */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#159b7d] dark:border-teal-800/70 dark:bg-teal-900/30 dark:text-teal-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        Platform Features
                    </span>

                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                        Built for Meaningful Community Action
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                        Everything citizens and organizers need to launch local
                        initiatives, mobilize volunteers, and create lasting
                        neighborhood impact.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {bentoFeatures.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-emerald-100/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-xl hover:shadow-emerald-900/5 dark:border-slate-800 dark:hover:border-teal-800 sm:p-7 ${feature.cardBg} ${feature.span}`}
                            >
                                {/* Top Row: Icon + Tag */}
                                <div className="mb-6 flex items-center justify-between gap-3">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${feature.iconWrap}`}
                                    >
                                        <Icon size={24} strokeWidth={1.8} />
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${feature.badgeClass}`}
                                    >
                                        {feature.tag}
                                    </span>
                                </div>

                                {/* Title & Description */}
                                <div>
                                    <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#159b7d] dark:text-white dark:group-hover:text-teal-300">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-white to-teal-50 p-8 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40 sm:p-10">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                                Your Community Needs You.
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                                Be the reason someone smiles today. Find an
                                event and start making a difference.
                            </p>
                        </div>

                        <Link
                            href="/events"
                            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#269b90] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#20877e] hover:shadow-lg"
                        >
                            Explore Events
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feature;
