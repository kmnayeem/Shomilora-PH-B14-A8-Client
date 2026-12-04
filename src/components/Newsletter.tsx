
import React from "react";
import { Send } from "lucide-react";

const Newsletter = () => {
    return (
        <section className="w-full bg-background px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto w-full max-w-5xl">
                <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 text-center shadow-sm transition-colors duration-300 sm:px-10 sm:py-16">

                    {/* Subtle Background Glows */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/15 blur-[100px]"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full bg-accent/15 blur-[100px]"
                    />

                    {/* Eyebrow */}
                    <p className="text-xs font-bold uppercase tracking-[1.8px] text-primary">
                        COMMUNITY UPDATES
                    </p>

                    {/* Heading */}
                    <h2 className="mx-auto mt-3 max-w-xl text-2xl font-extrabold tracking-tight text-heading sm:text-4xl">
                        Stay Connected. Make a Difference.
                    </h2>

                    {/* Description */}
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-foreground sm:text-base">
                        Be the first to know about upcoming community
                        initiatives, local fundraising campaigns, and
                        volunteer opportunities. Get meaningful updates
                        and discover new ways to make a positive impact
                        in your neighborhood.
                    </p>

                    {/* Static Email Input & Subscribe Button */}
                    <div className="mx-auto mt-8 flex max-w-lg flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            aria-label="Enter your email address"
                            className="h-12 flex-1 rounded-xl border border-border bg-elevated px-4 text-sm text-heading outline-none placeholder:text-foreground/60 transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                        />

                        <button
                            type="button"
                            className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#090909]"
                        >
                            <Send className="h-4 w-4" />
                            Subscribe Now
                        </button>
                    </div>

                    {/* Footer Note */}
                    <p className="mt-4 text-xs text-foreground">
                        Your inbox deserves good news. No spam, just meaningful updates.
                    </p>

                </div>
            </div>
        </section>
    );
};

export default Newsletter;
