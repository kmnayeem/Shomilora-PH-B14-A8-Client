
import React from "react";
import Link from "next/link";

// Statistics Data
const stats = [
    {
        value: "1,250+",
        label: "Registered Volunteers",
        color: "text-teal-600 dark:text-teal-400",
    },
    {
        value: "85+",
        label: "Community Initiatives",
        color: "text-emerald-600 dark:text-emerald-400",
    },
    {
        value: "32",
        label: "Partner Organizations",
        color: "text-indigo-600 dark:text-indigo-400",
    },
    {
        value: "12+",
        label: "Communities Reached",
        color: "text-amber-500 dark:text-amber-400",
    },
];

// Arrow Icon
const ArrowIcon = () => (
    <svg
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 12h14m-6-6 6 6-6 6"
        />
    </svg>
);

// Heart Icon
const HeartIcon = () => (
    <svg
        aria-hidden="true"
        className="h-5 w-5 text-teal-500 dark:text-teal-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"
        />
    </svg>
);

// Button Styles
const buttonBase =
    "inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 sm:w-auto lg:min-h-14 lg:px-8";

// Hero Component
const Hero = () => {
    return (
        <section className="relative isolate flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-hidden bg-gradient-to-b from-teal-50 via-white to-slate-50 px-5 py-14 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 sm:px-8 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">

            {/* Background Decorations */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 -top-20 -z-10 h-[450px] w-[450px] rounded-full bg-teal-400/20 blur-[130px] dark:bg-teal-500/10"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-40 -z-10 h-[450px] w-[450px] rounded-full bg-emerald-400/20 blur-[130px] dark:bg-emerald-500/10"
            />

            {/* Main Container */}
            <div className="mx-auto w-full max-w-[1440px]">

                {/* Hero Content */}
                <div className="mx-auto max-w-6xl text-center">

                    {/* Badge */}
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-100/60 px-5 py-2.5 text-xs font-semibold tracking-wide text-teal-700 dark:border-teal-800 dark:bg-teal-900/30 dark:text-teal-300 sm:mb-9 sm:text-sm">
                        <span aria-hidden="true" className="text-base">
                            ✳
                        </span>
                        Community-Driven Social Development Platform
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px] 2xl:text-[72px]">
                        Gather for Good.

                        <span className="mt-2 block bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent dark:from-teal-400 dark:via-teal-300 dark:to-emerald-400">
                            Transform Your Neighborhood.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mx-auto mt-6 max-w-4xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg lg:mt-7 lg:text-lg lg:leading-8">
                        Bring people together to create meaningful change.
                        Discover local initiatives, support community projects,
                        and become part of a movement building stronger,
                        healthier, and more connected neighborhoods.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:mt-9 lg:gap-4">

                        {/* Explore Events */}
                        <Link
                            href="/events"
                            className={`${buttonBase} group bg-teal-600 text-white shadow-lg shadow-teal-600/20 hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/30`}
                        >
                            Explore Upcoming Events
                            <ArrowIcon />
                        </Link>

                        {/* Create Event */}
                        <Link
                            href="/events/create"
                            className={`${buttonBase} border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-teal-700 dark:hover:bg-slate-700`}
                        >
                            <HeartIcon />
                            Create an Event
                        </Link>

                    </div>
                </div>

                {/* Statistics */}
                <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 sm:gap-5 lg:mt-20 lg:grid-cols-4 lg:gap-5">

                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="group rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-5 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-teal-800 sm:px-5 sm:py-7 lg:py-7"
                        >
                            <h2
                                className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${stat.color}`}
                            >
                                {stat.value}
                            </h2>

                            <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm lg:text-sm">
                                {stat.label}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Bottom Note */}
                <div className="mt-8 text-center lg:mt-10">
                    <p className="text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400 sm:text-sm">
                        Small Actions. Stronger Communities. Lasting Impact.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default Hero;
