"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
    AlertCircle,
    CalendarX2,
    Loader2,
    Plus,
    RefreshCw,
    Settings,
    Trash2,
} from "lucide-react";
import EventCard from "@/components/EventCard";
import { useSession } from "@/lib/auth-client";
import {
    API_URL,
    IEvent,
    getEventId,
    normalizeEventDate,
} from "@/types/type";

export default function ManageEventsPage() {
    const router = useRouter();
    const { data: session, isPending: sessionPending } = useSession();
    const user = session?.user;
    const userEmail = user?.email || "";
    const token = session?.session?.token || "";

    const [events, setEvents] = useState<IEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [eventToDelete, setEventToDelete] = useState<IEvent | null>(null);
    const [deletingId, setDeletingId] = useState("");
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

        async function loadMyEvents() {
            try {
                const res = await fetch(
                    `${API_URL}/my-events/${encodeURIComponent(userEmail)}`,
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
                        errData.message || "Failed to load your events."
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
                console.error("Failed to fetch my events:", err);
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load your created events."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadMyEvents();

        return () => {
            cancelled = true;
        };
    }, [sessionPending, userEmail, token, reloadKey]);

    const handleConfirmDelete = async () => {
        if (!eventToDelete || !userEmail || !token) return;

        const targetId = getEventId(eventToDelete);
        if (!targetId) return;

        if (eventToDelete.email?.toLowerCase() !== userEmail.toLowerCase()) {
            toast.error("You can only delete events you created.");
            setEventToDelete(null);
            return;
        }

        setDeletingId(targetId);

        try {
            const res = await fetch(`${API_URL}/events/${targetId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(result.message || "Failed to delete event.");
            }

            setEvents((prev) =>
                prev.filter((event) => getEventId(event) !== targetId)
            );
            setEventToDelete(null);
            toast.success("Event deleted successfully!");
            router.refresh();
        } catch (err) {
            console.error("Delete Event Error:", err);
            toast.error(
                err instanceof Error ? err.message : "Failed to delete event."
            );
        } finally {
            setDeletingId("");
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
                            <Settings className="h-3.5 w-3.5" />
                            Organizer Dashboard
                        </span>

                        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl lg:text-4xl">
                            Manage My Events
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                            View, edit, or delete the community events you have
                            created.
                        </p>
                    </div>

                    <Link
                        href="/add-events"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#269b90] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e]"
                    >
                        <Plus className="h-4 w-4" />
                        Create Event
                    </Link>
                </div>

                {/* Loading State */}
                {loading && (
                    <div
                        aria-busy="true"
                        aria-label="Loading your events"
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
                            Could not load your events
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
                            No Created Events Yet
                        </h2>

                        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                            You haven&apos;t created any events yet. Start a new
                            community initiative today!
                        </p>

                        <Link
                            href="/add-events"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            <Plus className="h-4 w-4" />
                            Create an Event
                        </Link>
                    </div>
                )}

                {/* Created Events Grid */}
                {!loading && !error && events.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => {
                            const eventId = getEventId(event);
                            return (
                                <EventCard
                                    key={eventId || `${event.title}-${event.date}`}
                                    event={event}
                                    isOwner={true}
                                    onDeleteClick={(selected) =>
                                        setEventToDelete(selected)
                                    }
                                    isDeleting={deletingId === eventId}
                                />
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Delete Confirmation Dialog */}
            {eventToDelete && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="delete-dialog-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-xs"
                >
                    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                        <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
                                <Trash2 className="h-5 w-5" />
                            </span>

                            <div>
                                <h2
                                    id="delete-dialog-title"
                                    className="text-lg font-bold text-slate-900 dark:text-white"
                                >
                                    Delete Event?
                                </h2>

                                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                                    Are you sure you want to delete{" "}
                                    <span className="font-semibold text-slate-900 dark:text-white">
                                        {eventToDelete.title}
                                    </span>
                                    ? This action cannot be undone.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                disabled={Boolean(deletingId)}
                                onClick={() => setEventToDelete(null)}
                                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={Boolean(deletingId)}
                                onClick={handleConfirmDelete}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
                            >
                                {deletingId && (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                )}
                                {deletingId ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

