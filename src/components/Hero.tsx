import React from "react";
import Image from "next/image";
import Link from "next/link";
import heroImage from "@/assets/hero_image.jpg";

// Statistics Data
const stats = [
    {
        value: "1,250+",
        label: "Registered Volunteers",
        color: "text-primary",
    },
    {
        value: "85+",
        label: "Community Initiatives",
        color: "text-primary",
    },
    {
        value: "32",
        label: "Partner Organizations",
        color: "text-accent",
    },
    {
        value: "12+",
        label: "Communities Reached",
        color: "text-accent",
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
        className="h-5 w-5 text-primary"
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

const buttonBase =
    "inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-auto lg:min-h-14 lg:px-8";

const Hero = () => {
    return (
        <section className="relative isolate flex min-h-[calc(100vh-72px)] flex-col justify-center overflow-hidden bg-background px-5 py-14 transition-colors duration-300 sm:px-8 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">
            {/* Background Decorations */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 -top-20 -z-10 h-[450px] w-[450px] rounded-full bg-primary/15 blur-[130px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-40 -z-10 h-[450px] w-[450px] rounded-full bg-accent/15 blur-[130px]"
            />

            {/* Main Container */}
            <div className="mx-auto w-full max-w-7xl">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Hero Text Content */}
                    <div className="text-center lg:col-span-7 lg:text-left">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold tracking-wide text-primary sm:text-sm">
                            <span aria-hidden="true" className="text-base text-accent">
                                ✳
                            </span>
                            Community-Driven Social Development Platform
                        </div>

                        <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-heading sm:text-5xl lg:text-6xl">
                            Together, We Can{" "}
                            <span className="text-primary">
                                Make a Difference.
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-foreground sm:text-lg lg:mx-0 lg:leading-8">
                            Join hands with your community to create meaningful
                            change. Discover local initiatives, support people
                            in need, and participate in events that make our
                            world a better place.
                        </p>

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                            <Link
                                href="/events"
                                className={`${buttonBase} group bg-primary text-white shadow-lg transition hover:opacity-90 dark:text-[#101B17]`}
                            >
                                Explore Events
                                <ArrowIcon />
                            </Link>

                            <Link
                                href="/add-events"
                                className={`${buttonBase} border border-border bg-card text-heading shadow-sm hover:border-primary hover:bg-secondary`}
                            >
                                <HeartIcon />
                                Create an Event
                            </Link>
                        </div>
                    </div>

                    {/* Hero Community Image */}
                    <div className="lg:col-span-5">
                        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-xl transition-colors duration-300">
                            <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-80 lg:h-[380px]">
                                <Image
                                    src={heroImage}
                                    alt="Community volunteers working together at a Shomilora social development drive"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 42vw"
                                    className="object-cover"
                                />
                            </div>

                            <div className="mt-3 flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                                        Grassroots Action
                                    </p>
                                    <p className="text-sm font-bold text-heading">
                                        Volunteer-Led Local Drives
                                    </p>
                                </div>
                                <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-primary border border-border">
                                    Active Now
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div className="mx-auto mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-16 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="group rounded-2xl border border-border bg-card px-3 py-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl sm:px-5 sm:py-7"
                        >
                            <h2
                                className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${stat.color}`}
                            >
                                {stat.value}
                            </h2>

                            <p className="mt-2 text-xs font-medium text-foreground sm:text-sm">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom Note */}
                <div className="mt-8 text-center lg:mt-10">
                    <p className="text-xs font-medium tracking-wide text-foreground sm:text-sm">
                        Small Actions. Stronger Communities. Lasting Impact.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
