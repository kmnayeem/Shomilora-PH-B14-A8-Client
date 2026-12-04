"use client";

import React, { useEffect, useState } from "react";
import {
    AlertCircle,
    CalendarDays,
    Camera,
    History,
    ImageOff,
    MapPin,
    RefreshCw,
} from "lucide-react";
import EventCard from "@/components/EventCard";
import {
    API_URL,
    IEvent,
    findEventType,
    formatEventDate,
    getEventId,
    getTodayDateString,
    normalizeEventDate,
} from "@/types/type";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const CommunityGallery = () => {
    const [pastEvents, setPastEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);
    const [showAll, setShowAll] = useState(false);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        setShowAll(false);
        setReloadKey((prev) => prev + 1);
    };

    useEffect(() => {
        let cancelled = false;

        async function loadPastEvents() {
            try {
                // Get JWT token from Better Auth
                const token = await getTokenFromClient();

                if (!token) {
                    throw new Error("Please login first.");
                }

                // Send JWT token to Express backend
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
                        errData.message || "Failed to load past events."
                    );
                }

                const data: unknown = await res.json();

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected response format from server.");
                }

                const today = getTodayDateString();

                const completed = (data as IEvent[])
                    .filter((event) => {
                        const date = normalizeEventDate(event.date);
                        return Boolean(date && date < today);
                    })
                    .sort((a, b) =>
                        normalizeEventDate(b.date).localeCompare(
                            normalizeEventDate(a.date)
                        )
                    );

                if (!cancelled) {
                    setPastEvents(completed);
                    setError("");
                    setShowAll(false);
                }
            } catch (err) {
                console.error("Failed to fetch past events:", err);

                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load community gallery."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadPastEvents();

        return () => {
            cancelled = true;
        };
    }, [reloadKey]);

    return (
        <section className="w-full bg-background px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto w-full max-w-7xl">

                {/* Section Heading */}
                <div className="mx-auto mb-10 max-w-2xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-[1.5px] text-primary">
                        <Camera className="h-3.5 w-3.5 text-accent" />
                        Community Gallery
                    </span>

                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-heading sm:text-3xl lg:text-4xl">
                        Completed Initiatives &amp; Past Drives
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground">
                        Look back at previously completed community events that
                        brought neighbors together for real local impact.
                    </p>
                </div>

                {/* Loading State */}
                {loading && (
                    <div
                        aria-busy="true"
                        aria-label="Loading past events gallery"
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {Array.from({ length: 3 }).map((_, index) => (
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
                    <div className="mx-auto max-w-lg rounded-2xl border border-rose-500/30 bg-card p-8 text-center shadow-sm">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                            <AlertCircle className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            Could not load completed events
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
                {!loading && !error && pastEvents.length === 0 && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                            <History className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-heading">
                            No Completed Events Yet
                        </h3>

                        <p className="mt-1.5 text-sm text-foreground">
                            Past events will appear here automatically once
                            scheduled drives are completed.
                        </p>
                    </div>
                )}

                {/* Past Events Grid */}
                {!loading && !error && pastEvents.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {pastEvents
                                .slice(0, showAll ? pastEvents.length : 6)
                                .map((event) => {
                                    const eventId = getEventId(event);
                                    const eventDate = normalizeEventDate(
                                        event.date
                                    );
                                    const isFinished = Boolean(
                                        eventDate &&
                                            eventDate < getTodayDateString()
                                    );

                                    if (!isFinished) {
                                        return (
                                            <EventCard
                                                key={
                                                    eventId ||
                                                    `${event.title}-${event.date}`
                                                }
                                                event={event}
                                            />
                                        );
                                    }

                                    const matchedType = findEventType(
                                        event.type
                                    );
                                    const typeLabel = matchedType
                                        ? matchedType.name
                                        : event.type || "Community";
                                    const formattedDate = formatEventDate(
                                        event.date
                                    );

                                    return (
                                        <article
                                            key={
                                                eventId ||
                                                `${event.title}-${event.date}`
                                            }
                                            className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm"
                                        >
                                            {/* Thumbnail */}
                                            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-secondary">
                                                {event.thumbnail ? (
                                                    <img
                                                        src={event.thumbnail}
                                                        alt={event.title}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-secondary text-muted-foreground">
                                                        <ImageOff className="h-8 w-8" />
                                                        <span className="text-xs font-medium">
                                                            No preview available
                                                        </span>
                                                    </div>
                                                )}

                                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                                                {/* Category Badge (non-clickable) */}
                                                <div className="absolute left-4 top-4">
                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-xs font-bold text-gray-800 shadow-md backdrop-blur-md">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                                        {typeLabel}
                                                    </span>
                                                </div>

                                                {/* Date Badge */}
                                                <div className="absolute bottom-3 left-4 flex items-center gap-2 rounded-lg border border-white/20 bg-black/45 px-3 py-2 text-white shadow-md backdrop-blur-md">
                                                    <CalendarDays className="h-4 w-4" />
                                                    <span className="text-xs font-semibold">
                                                        {formattedDate}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="flex flex-1 flex-col p-4">
                                                <h3 className="mb-1.5 line-clamp-2 min-h-[3rem] text-lg font-bold leading-6 tracking-tight text-heading">
                                                    {event.title}
                                                </h3>

                                                <div className="mb-2 flex items-center gap-2 rounded-lg bg-secondary/60 px-3 py-2">
                                                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                                                        <MapPin className="h-4 w-4 text-primary" />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                                            Location
                                                        </p>
                                                        <p className="truncate text-sm font-medium text-foreground">
                                                            {event.location ||
                                                                "Location not specified"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="mb-2 border-t border-border/70" />

                                                <div className="mt-0 flex items-center">
                                                    <span
                                                        aria-label="Event Finished"
                                                        className="inline-flex min-h-10 flex-1 cursor-default select-none items-center justify-center rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm font-semibold text-rose-500"
                                                    >
                                                        Event Finished
                                                    </span>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                        </div>

                        {/* See All / Show Less Button */}
                        {pastEvents.length > 6 && (
                            <div className="mt-10 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowAll((prev) => !prev)
                                    }
                                    aria-expanded={showAll}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 dark:text-[#101B17]"
                                >
                                    {showAll
                                        ? "Show Less"
                                        : "See All Past Events"}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default CommunityGallery;
