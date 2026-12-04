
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
import EventFilterBar from "@/components/EventFilterBar";
import { useSession } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import {
    API_URL,
    IEvent,
    filterAndSortEvents,
    findEventType,
    getEventId,
    isUpcomingEvent,
} from "@/types/type";

interface AllEventsProps {
    categorySlug?: string;
    isHomePage?: boolean;
}

const AllEvents = ({ categorySlug, isHomePage = false }: AllEventsProps) => {
    const { data: session, isPending } = useSession();
    const userEmail = session?.user?.email?.toLowerCase() || "";

    const [allUpcomingEvents, setAllUpcomingEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const [selectedCategory, setSelectedCategory] = useState(
        categorySlug || "all"
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [isDesktop, setIsDesktop] = useState(true);

    // Responsive screen size
    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 768px)");

        const updateMatches = () => {
            setIsDesktop(mediaQuery.matches);
        };

        updateMatches();
        mediaQuery.addEventListener("change", updateMatches);

        return () => {
            mediaQuery.removeEventListener("change", updateMatches);
        };
    }, []);

    const handleRetry = useCallback(() => {
        setLoading(true);
        setError("");
        setReloadKey((prev) => prev + 1);
    }, []);

    // Fetch Events with JWT Authentication
    useEffect(() => {
        let cancelled = false;

        async function loadEvents() {
            try {
                // Wait until Better Auth session is loaded
                if (isPending) return;

                // Get JWT token
                const token = await getTokenFromClient();

                if (!token) {
                    throw new Error(
                        "Authentication required. Please login first."
                    );
                }

                // Send JWT token to backend
                const res = await fetch(`${API_URL}/events`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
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
                    throw new Error(
                        "Unexpected response format from server."
                    );
                }

                // Filter upcoming events and remove duplicates
                const seenIds = new Set<string>();

                const upcomingEvents = (data as IEvent[]).filter((event) => {
                    if (!isUpcomingEvent(event.date)) return false;

                    const id = getEventId(event);

                    if (id && seenIds.has(id)) return false;

                    if (id) seenIds.add(id);

                    return true;
                });

                if (!cancelled) {
                    setAllUpcomingEvents(upcomingEvents);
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
                if (!cancelled && !isPending) {
                    setLoading(false);
                }
            }
        }

        loadEvents();

        return () => {
            cancelled = true;
        };
    }, [reloadKey, isPending]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
    };

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
    };

    const handleResetFilters = () => {
        setSelectedCategory("all");
        setSearchQuery("");
    };

    const activeCategory =
        selectedCategory !== "all"
            ? findEventType(selectedCategory)
            : undefined;

    const filteredEvents = filterAndSortEvents(
        allUpcomingEvents,
        selectedCategory,
        searchQuery
    );

    const initialLimit = isDesktop ? 9 : 6;

    const visibleEvents = isHomePage
        ? filteredEvents.slice(0, initialLimit)
        : filteredEvents;

    const hasMoreEvents =
        isHomePage && filteredEvents.length > initialLimit;

    const headingTitle = activeCategory
        ? `Upcoming ${activeCategory.name} Events`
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
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#090909]"
                    >
                        <Plus className="h-4 w-4" />
                        Create Event
                    </Link>
                </div>

                {/* Category Filter & Search */}
                <EventFilterBar
                    selectedCategory={selectedCategory}
                    onCategoryChange={handleCategoryChange}
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                />

                {/* Loading State */}
                {(loading || isPending) && (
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
                {!loading && !isPending && error && (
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
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#090909]"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading &&
                    !isPending &&
                    !error &&
                    filteredEvents.length === 0 && (
                        <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-10 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                                <CalendarX2 className="h-6 w-6" />
                            </span>

                            {allUpcomingEvents.length === 0 ? (
                                <>
                                    <h3 className="mt-4 text-lg font-bold text-heading">
                                        No Upcoming Events Yet
                                    </h3>

                                    <p className="mt-1.5 text-sm text-foreground">
                                        There are currently no scheduled future
                                        events. Be the first to organize a community
                                        drive!
                                    </p>

                                    <Link
                                        href="/add-events"
                                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#090909]"
                                    >
                                        <Plus className="h-4 w-4" />
                                        Create an Event
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <h3 className="mt-4 text-lg font-bold text-heading">
                                        No events found. Try another search.
                                    </h3>

                                    <p className="mt-1.5 text-sm text-foreground">
                                        Try adjusting your search keywords or
                                        selecting a different category.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={handleResetFilters}
                                        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                                    >
                                        Clear Filters
                                    </button>
                                </>
                            )}
                        </div>
                    )}

                {/* Events Grid */}
                {!loading &&
                    !isPending &&
                    !error &&
                    visibleEvents.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {visibleEvents.map((event) => {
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
                                })}
                            </div>

                            {hasMoreEvents && (
                                <div className="mt-10 text-center">
                                    <Link
                                        href="/events"
                                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white dark:hover:text-[#090909]"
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
