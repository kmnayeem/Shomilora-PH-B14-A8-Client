"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    AlertCircle,
    ArrowRight,
    CalendarX2,
    RefreshCw,
    Sparkles,
    Plus,
} from "lucide-react";
import EventCard from "@/components/EventCard";
import { useSession } from "@/lib/auth-client";
import {
    API_URL,
    IEvent,
    eventTypes,
    findEventType,
    getEventId,
    isUpcomingEvent,
    normalizeEventDate,
} from "@/types/type";

interface AllEventsProps {
    categorySlug?: string;
    maxEvents?: number;
    showViewAll?: boolean;
}

const AllEvents = ({
    categorySlug,
    maxEvents,
    showViewAll = false,
}: AllEventsProps) => {
    const { data: session } = useSession();
    const userEmail = session?.user?.email?.toLowerCase() || "";

    const activeCategory = findEventType(categorySlug);

    const [events, setEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const handleRetry = useCallback(() => {
        setLoading(true);
        setError("");
        setReloadKey((prev) => prev + 1);
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function loadEvents() {
            try {
                const endpoint =
                    maxEvents === 6 && !categorySlug
                        ? `${API_URL}/upcoming-events`
                        : `${API_URL}/events`;

                const res = await fetch(endpoint, {
                    cache: "no-store",
                });

                if (!res.ok) {
                    const errData = await res.json().catch(() => ({}));
                    throw new Error(
                        errData.message || "Failed to load upcoming events."
                    );
                }

                const data: unknown = await res.json();

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected response format from server.");
                }

                const upcomingEvents = (data as IEvent[])
                    .filter((event) => isUpcomingEvent(event.date))
                    .filter((event) => {
                        if (!categorySlug) return true;
                        if (!activeCategory) return false;
                        const matched = findEventType(event.type);
                        return matched?.slug === activeCategory.slug;
                    })
                    .sort((a, b) =>
                        normalizeEventDate(a.date).localeCompare(
                            normalizeEventDate(b.date)
                        )
                    );

                if (!cancelled) {
                    setEvents(upcomingEvents);
                    setError("");
                }
            } catch (err) {
                console.error("Failed to fetch events:", err);
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to connect to the server."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadEvents();

        return () => {
            cancelled = true;
        };
    }, [categorySlug, activeCategory, maxEvents, reloadKey]);

    const headingTitle = activeCategory
        ? `Upcoming ${activeCategory.name} Events`
        : categorySlug
          ? "Category Not Found"
          : "Upcoming Community Events";

    return (
        <section className="w-full bg-card/50 px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto w-full max-w-7xl">
                {/* Section Header */}
                <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                            <Sparkles className="h-3.5 w-3.5 text-accent" />
                            {activeCategory
                                ? activeCategory.name
                                : "Active Initiatives"}
                        </span>

                        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl lg:text-4xl">
                            {headingTitle}
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm text-foreground">
                            Join upcoming grassroots drives happening across your
                            neighborhood. Only future and today&apos;s active
                            events are shown.
                        </p>
                    </div>

                    <Link
                        href="/add-events"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#101B17]"
                    >
                        <Plus className="h-4 w-4" />
                        Create Event
                    </Link>
                </div>

                {/* Category Filter Links */}
                <div className="mb-9 flex flex-wrap items-center gap-2">
                    <Link
                        href="/events"
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                            !categorySlug
                                ? "bg-primary text-white shadow-sm dark:text-[#101B17]"
                                : "border border-border bg-card text-foreground hover:border-primary hover:text-primary"
                        }`}
                    >
                        All Events
                    </Link>

                    {eventTypes.map((item) => {
                        const isActive = activeCategory?.slug === item.slug;

                        return (
                            <Link
                                key={item.slug}
                                href={`/category/${item.slug}`}
                                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                                    isActive
                                        ? "bg-primary text-white shadow-sm dark:text-[#101B17]"
                                        : "border border-border bg-card text-foreground hover:border-primary hover:text-primary"
                                }`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Loading State */}
                {loading && (
                    <div
                        aria-busy="true"
                        aria-label="Loading upcoming events"
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex h-[380px] animate-pulse flex-col overflow-hidden rounded-2xl border border-border bg-card"
                            >
                                <div className="h-48 w-full bg-secondary" />
                                <div className="flex flex-1 flex-col p-5">
                                    <div className="mb-3 h-3.5 w-24 rounded bg-secondary" />
                                    <div className="mb-2 h-5 w-4/5 rounded bg-secondary" />
                                    <div className="mb-4 h-5 w-2/3 rounded bg-secondary" />
                                    <div className="mb-6 h-4 w-1/2 rounded bg-secondary" />
                                    <div className="mt-auto h-10 w-full rounded-xl bg-secondary" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-rose-500/30 bg-card p-8 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                            <AlertCircle className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            Could not load upcoming events
                        </h3>

                        <p className="mt-1.5 text-sm text-foreground">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#101B17]"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && events.length === 0 && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-10 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                            <CalendarX2 className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            {activeCategory
                                ? `No Upcoming ${activeCategory.name} Events`
                                : categorySlug
                                  ? "No Matching Category"
                                  : "No Upcoming Events Yet"}
                        </h3>

                        <p className="mt-1.5 text-sm text-foreground">
                            {activeCategory
                                ? `There are currently no upcoming ${activeCategory.name.toLowerCase()} events scheduled.`
                                : "There are currently no scheduled future events. Be the first to organize a community drive!"}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            {categorySlug && (
                                <Link
                                    href="/events"
                                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                                >
                                    View All Events
                                </Link>
                            )}

                            <Link
                                href="/add-events"
                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#101B17]"
                            >
                                <Plus className="h-4 w-4" />
                                Create an Event
                            </Link>
                        </div>
                    </div>
                )}

                {/* Events Grid */}
                {!loading && !error && events.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {(maxEvents ? events.slice(0, maxEvents) : events).map(
                                (event) => {
                                    const eventId = getEventId(event);
                                    const isOwner =
                                        Boolean(userEmail) &&
                                        event.email?.toLowerCase() === userEmail;

                                    return (
                                        <EventCard
                                            key={
                                                eventId ||
                                                `${event.title}-${event.date}`
                                            }
                                            event={event}
                                            isOwner={isOwner}
                                        />
                                    );
                                }
                            )}
                        </div>

                        {showViewAll && (
                            <div className="mt-10 text-center">
                                <Link
                                    href="/events"
                                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white dark:hover:text-[#101B17]"
                                >
                                    View All Events
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default AllEvents;
