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
        cardTone: "bg-card",
        iconTone:
            "bg-secondary text-primary group-hover:bg-primary group-hover:text-white dark:group-hover:text-[#101B17]",
    },
    {
        title: "Join Events",
        description:
            "Discover upcoming social initiatives and participate in meaningful community activities.",
        icon: Users,
        tag: "Participate",
        span: "lg:col-span-1",
        cardTone: "bg-card",
        iconTone:
            "bg-secondary text-primary group-hover:bg-primary group-hover:text-white dark:group-hover:text-[#101B17]",
    },
    {
        title: "Community Support",
        description:
            "Support people in need through food donations, winter relief, medical assistance, and charity campaigns.",
        icon: HeartHandshake,
        tag: "Support",
        span: "lg:col-span-1",
        cardTone: "bg-secondary/45",
        iconTone:
            "bg-card text-primary group-hover:bg-primary group-hover:text-white dark:group-hover:text-[#101B17]",
    },
    {
        title: "Local Opportunities",
        description:
            "Discover social development events and volunteering opportunities in your local community.",
        icon: MapPin,
        tag: "Nearby",
        span: "lg:col-span-1",
        cardTone: "bg-secondary/45",
        iconTone:
            "bg-card text-primary group-hover:bg-primary group-hover:text-white dark:group-hover:text-[#101B17]",
    },
    {
        title: "Track Your Impact",
        description:
            "Keep track of your joined events and manage your community participation in one place.",
        icon: ChartNoAxesCombined,
        tag: "Impact",
        span: "lg:col-span-1",
        cardTone: "bg-card",
        iconTone:
            "bg-accent/20 text-accent group-hover:bg-accent group-hover:text-[#101B17]",
    },
    {
        title: "Secure Platform",
        description:
            "Enjoy a secure experience with authentication and protected event management.",
        icon: ShieldCheck,
        tag: "Trusted",
        span: "lg:col-span-2",
        cardTone: "bg-card",
        iconTone:
            "bg-secondary text-primary group-hover:bg-primary group-hover:text-white dark:group-hover:text-[#101B17]",
    },
];

const Feature = () => {
    return (
        <section className="relative overflow-hidden bg-background px-4 py-16 transition-colors duration-300 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            {/* Subtle Ambient Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
            />

            <div className="mx-auto w-full max-w-7xl">
                {/* Section Header */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Sparkles className="h-3.5 w-3.5 text-accent" />
                        Platform Features
                    </span>

                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-heading sm:text-4xl">
                        Built for Meaningful Community Action
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground sm:text-base">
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
                                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-xl sm:p-7 ${feature.cardTone} ${feature.span}`}
                            >
                                {/* Top Row: Icon + Tag */}
                                <div className="mb-6 flex items-center justify-between gap-3">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${feature.iconTone}`}
                                    >
                                        <Icon size={24} strokeWidth={1.8} />
                                    </div>

                                    <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                                        {feature.tag}
                                    </span>
                                </div>

                                {/* Title & Description */}
                                <div>
                                    <h3 className="text-lg font-bold tracking-tight text-heading transition-colors group-hover:text-primary">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-2.5 text-sm leading-relaxed text-foreground">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-secondary/60 p-8 shadow-sm transition-colors duration-300 sm:p-10">
                    <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
                                Your Community Needs You.
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
                                Be the reason someone smiles today. Find an
                                event and start making a difference.
                            </p>
                        </div>

                        <Link
                            href="/events"
                            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-lg dark:text-[#101B17]"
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
