"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Camera, History, RefreshCw } from "lucide-react";
import EventCard from "@/components/EventCard";
import {
    API_URL,
    IEvent,
    getEventId,
    getTodayDateString,
    normalizeEventDate,
} from "@/types/type";

const CommunityGallery = () => {
    const [pastEvents, setPastEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        setReloadKey((prev) => prev + 1);
    };

    useEffect(() => {
        let cancelled = false;

        async function loadPastEvents() {
            try {
                const res = await fetch(`${API_URL}/events`, {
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
                    )
                    .slice(0, 6);

                if (!cancelled) {
                    setPastEvents(completed);
                    setError("");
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
        <section className="w-full bg-slate-50 px-4 py-14 transition-colors duration-300 dark:bg-slate-950 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto w-full max-w-7xl">
                <div className="mx-auto mb-10 max-w-2xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-[1.5px] text-teal-600 dark:bg-teal-900/30 dark:text-teal-400">
                        <Camera className="h-3.5 w-3.5" />
                        Community Gallery
                    </span>

                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl lg:text-4xl">
                        Completed Initiatives &amp; Past Drives
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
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
                                className="flex h-[380px] animate-pulse flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900"
                            >
                                <div className="h-48 w-full bg-slate-200 dark:bg-slate-800" />
                                <div className="flex flex-1 flex-col p-5">
                                    <div className="mb-3 h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                                    <div className="mb-2 h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                                    <div className="mb-4 h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                                    <div className="mb-6 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                                    <div className="mt-auto h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
                            <AlertCircle className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                            Could not load completed events
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && pastEvents.length === 0 && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-[#159b7d] dark:bg-teal-900/30 dark:text-teal-300">
                            <History className="h-6 w-6" />
                        </span>

                        <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                            No Completed Events Yet
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                            Past events will appear here automatically once
                            scheduled drives are completed.
                        </p>
                    </div>
                )}

                {/* Past Events Grid */}
                {!loading && !error && pastEvents.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {pastEvents.map((event) => {
                            const eventId = getEventId(event);
                            return (
                                <EventCard
                                    key={eventId || `${event.title}-${event.date}`}
                                    event={event}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default CommunityGallery;
