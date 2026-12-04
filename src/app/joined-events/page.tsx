"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
    AlertCircle,
    CalendarCheck,
    CalendarX2,
    Compass,
    Loader2,
    RefreshCw,
} from "lucide-react";
import EventCard from "@/components/EventCard";
import { useSession } from "@/lib/auth-client";
import {
    API_URL,
    IEvent,
    getEventId,
    normalizeEventDate,
} from "@/types/type";

export default function JoinedEventsPage() {
    const router = useRouter();
    const { data: session, isPending: sessionPending } = useSession();
    const user = session?.user;
    const userEmail = user?.email || "";
    const token = session?.session?.token || "";

    const [events, setEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancellingId, setCancellingId] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    // Redirect unauthenticated users to sign in
    useEffect(() => {
        if (!sessionPending && !user) {
            router.replace("/signin?error=auth_required");
        }
    }, [sessionPending, user, router]);

    const handleRetry = useCallback(() => {
        setLoading(true);
        setError("");
        setReloadKey((prev) => prev + 1);
    }, []);

    useEffect(() => {
        if (sessionPending || !userEmail || !token) return;

        let cancelled = false;

        async function loadJoinedEvents() {
            try {
                const res = await fetch(
                    `${API_URL}/joined-events/${encodeURIComponent(userEmail)}`,
                    {
                        cache: "no-store",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!res.ok) {
                    const errData = await res.json().catch(() => ({}));
                    throw new Error(
                        errData.message || "Failed to load joined events."
                    );
                }

                const data: unknown = await res.json();

                if (!Array.isArray(data)) {
                    throw new Error("Unexpected response format from server.");
                }

                const sortedEvents = [...(data as IEvent[])].sort((a, b) =>
                    normalizeEventDate(a.date).localeCompare(
                        normalizeEventDate(b.date)
                    )
                );

                if (!cancelled) {
                    setEvents(sortedEvents);
                    setError("");
                }
            } catch (err) {
                console.error("Failed to fetch joined events:", err);
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load your joined events."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadJoinedEvents();

        return () => {
            cancelled = true;
        };
    }, [sessionPending, userEmail, token, reloadKey]);

    const handleCancelJoin = async (eventId: string) => {
        if (!userEmail || !eventId || !token) return;

        setCancellingId(eventId);

        try {
            const res = await fetch(`${API_URL}/events/${eventId}/join`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(
                    result.message || "Failed to cancel participation."
                );
            }

            setEvents((prev) =>
                prev.filter((event) => getEventId(event) !== eventId)
            );
            toast.success("Participation cancelled!");
        } catch (err) {
            console.error("Cancel Join Error:", err);
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to cancel participation."
            );
        } finally {
            setCancellingId("");
        }
    };

    if (sessionPending || !user) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-[#f5f7fa] dark:bg-slate-950">
                <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Checking your session...
                </p>
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-[#f5f7fa] px-4 py-12 transition-colors duration-300 dark:bg-slate-950 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">
                {/* Page Header */}
                <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf7f4] px-3 py-1 text-xs font-semibold text-[#159b7d] dark:bg-teal-900/30 dark:text-teal-300">
                            <CalendarCheck className="h-3.5 w-3.5" />
                            My Participation
                        </span>

                        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl lg:text-4xl">
                            Joined Events
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                            Events you have joined as a volunteer, sorted by
                            event date.
                        </p>
                    </div>

                    <Link
                        href="/events"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#269b90] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e]"
                    >
                        <Compass className="h-4 w-4" />
                        Explore Events
                    </Link>
                </div>

                {/* Loading State */}
                {loading && (
                    <div
                        aria-busy="true"
                        aria-label="Loading joined events"
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex h-[380px] animate-pulse flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-slate-700/80 dark:bg-slate-800/60"
                            >
                                <div className="h-48 w-full bg-slate-200 dark:bg-slate-700" />
                                <div className="flex flex-1 flex-col p-5">
                                    <div className="mb-3 h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-700" />
                                    <div className="mb-2 h-5 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
                                    <div className="mb-4 h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
                                    <div className="mb-6 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
                                    <div className="mt-auto h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-700" />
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

                        <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                            Could not load joined events
                        </h2>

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
                {!loading && !error && events.length === 0 && (
                    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-[#159b7d] dark:bg-teal-900/30 dark:text-teal-300">
                            <CalendarX2 className="h-6 w-6" />
                        </span>

                        <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                            No Joined Events Yet
                        </h2>

                        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                            You haven&apos;t joined any community events yet.
                            Explore upcoming drives to get started!
                        </p>

                        <Link
                            href="/events"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            <Compass className="h-4 w-4" />
                            Browse Upcoming Events
                        </Link>
                    </div>
                )}

                {/* Joined Events Grid */}
                {!loading && !error && events.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => {
                            const eventId = getEventId(event);
                            return (
                                <EventCard
                                    key={eventId || `${event.title}-${event.date}`}
                                    event={event}
                                    onCancelJoin={handleCancelJoin}
                                    isCancelling={cancellingId === eventId}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}

