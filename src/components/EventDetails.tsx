"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
    AlertCircle,
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    ImageOff,
    Loader2,
    Mail,
    MapPin,
    Pencil,
    RefreshCw,
    Trash2,
    UserPlus,
    Users,
    XCircle,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import {
    API_URL,
    IEvent,
    findEventType,
    formatEventDate,
    getEventId,
    hasUserJoined,
    isUpcomingEvent,
} from "@/types/type";

interface EventDetailsProps {
    eventId: string;
}

const EventDetails = ({ eventId }: EventDetailsProps) => {
    const router = useRouter();
    const { data: session, isPending: sessionPending } = useSession();
    const userEmail = session?.user?.email?.toLowerCase() || "";

    const [event, setEvent] = useState<IEvent | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [imgError, setImgError] = useState(false);

    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [joining, setJoining] = useState(false);
    const [reloadKey, setReloadKey] = useState(0);

    const handleRetry = () => {
        setLoading(true);
        setError("");
        setImgError(false);
        setReloadKey((prev) => prev + 1);
    };

    useEffect(() => {
        let cancelled = false;

        async function loadEvent() {
            if (!eventId) {
                await Promise.resolve();
                if (!cancelled) {
                    setError("Invalid event ID.");
                    setLoading(false);
                }
                return;
            }

            try {
                const res = await fetch(`${API_URL}/events/${eventId}`, {
                    cache: "no-store",
                });

                const data = await res.json().catch(() => ({}));

                if (!res.ok) {
                    throw new Error(
                        data.message || "Failed to load event details."
                    );
                }

                if (!cancelled) {
                    setEvent(data as IEvent);
                    setError("");
                    setImgError(false);
                }
            } catch (err) {
                console.error("Failed to fetch event details:", err);
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load event details."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadEvent();

        return () => {
            cancelled = true;
        };
    }, [eventId, reloadKey]);

    const resolvedId = event ? getEventId(event) : eventId;
    const user = session?.user;
    const isOwner =
        !sessionPending &&
        Boolean(userEmail) &&
        Boolean(event?.email) &&
        event!.email.trim().toLowerCase() === userEmail.trim();
    const alreadyJoined = Boolean(event && hasUserJoined(event, userEmail));
    const joinedCount = Array.isArray(event?.joinedUsers)
        ? event.joinedUsers.length
        : 0;

    const handleJoinEvent = async () => {
        if (sessionPending) return;

        if (!user?.email) {
            router.push("/signin?error=auth_required");
            return;
        }

        if (isOwner) {
            toast.error("Event creators cannot join their own events.");
            return;
        }

        if (alreadyJoined) {
            toast.error("You have already joined this event.");
            return;
        }

        setJoining(true);

        try {
            const res = await fetch(`${API_URL}/events/${resolvedId}/join`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-email": user.email,
                },
                body: JSON.stringify({
                    email: user.email,
                    name: user.name || "",
                }),
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(result.message || "Failed to join event.");
            }

            setEvent((prev) =>
                prev
                    ? {
                          ...prev,
                          joinedUsers: result.joinedUsers || [
                              ...(prev.joinedUsers || []),
                              { email: user.email, name: user.name || "" },
                          ],
                      }
                    : prev
            );

            toast.success("Successfully joined the event!");
        } catch (err) {
            console.error("Join Event Error:", err);
            toast.error(
                err instanceof Error ? err.message : "Failed to join event."
            );
        } finally {
            setJoining(false);
        }
    };

    const handleCancelJoin = async () => {
        if (!user?.email || !resolvedId) {
            router.push("/signin?error=auth_required");
            return;
        }

        setJoining(true);

        try {
            const res = await fetch(`${API_URL}/events/${resolvedId}/join`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-email": user.email,
                },
                body: JSON.stringify({
                    email: user.email,
                }),
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(
                    result.message || "Failed to cancel participation."
                );
            }

            setEvent((prev) =>
                prev
                    ? {
                          ...prev,
                          joinedUsers:
                              result.joinedUsers ||
                              (prev.joinedUsers || []).filter((item) => {
                                  const itemEmail =
                                      typeof item === "string"
                                          ? item
                                          : item.email;
                                  return (
                                      (itemEmail || "").trim().toLowerCase() !==
                                      user.email.trim().toLowerCase()
                                  );
                              }),
                      }
                    : prev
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
            setJoining(false);
        }
    };

    const handleDelete = async () => {
        if (!isOwner || !resolvedId) {
            toast.error("You are not authorized to delete this event.");
            return;
        }

        setDeleting(true);

        try {
            const res = await fetch(`${API_URL}/events/${resolvedId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "x-user-email": userEmail,
                },
                body: JSON.stringify({
                    email: userEmail,
                }),
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(result.message || "Failed to delete event.");
            }

            toast.success("Event deleted successfully!");
            router.push("/events");
            router.refresh();
        } catch (err) {
            console.error("Delete Event Error:", err);
            toast.error(
                err instanceof Error ? err.message : "Failed to delete event."
            );
        } finally {
            setDeleting(false);
            setConfirmDelete(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-[#f5f7fa] px-4 dark:bg-slate-950">
                <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Loading event details...
                </p>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] px-4 py-12 dark:bg-slate-950">
                <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
                        <AlertCircle className="h-6 w-6" />
                    </span>

                    <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                        Event Not Available
                    </h1>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {error || "We could not find the event you requested."}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Events
                        </Link>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const upcoming = isUpcomingEvent(event.date);
    const matchedType = findEventType(event.type);
    const typeLabel = matchedType ? matchedType.name : event.type || "Community";

    return (
        <div className="min-h-screen bg-[#f5f7fa] px-4 py-10 transition-colors duration-300 dark:bg-slate-950 sm:px-6">
            <div className="mx-auto max-w-4xl">
                {/* Back Navigation */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#159b7d] dark:text-slate-300 dark:hover:text-teal-400"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Upcoming Events
                    </Link>

                    {isOwner && (
                        <div className="flex flex-wrap items-center gap-2">
                            <Link
                                href={`/events/${resolvedId}/edit`}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#269b90] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e]"
                            >
                                <Pencil className="h-4 w-4" />
                                Edit Event
                            </Link>

                            {!confirmDelete ? (
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(true)}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/50"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete Event
                                </button>
                            ) : (
                                <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 dark:border-rose-900/60 dark:bg-rose-950/40">
                                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                                        Delete?
                                    </span>
                                    <button
                                        type="button"
                                        disabled={deleting}
                                        onClick={handleDelete}
                                        className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
                                    >
                                        {deleting ? "Deleting..." : "Confirm"}
                                    </button>
                                    <button
                                        type="button"
                                        disabled={deleting}
                                        onClick={() => setConfirmDelete(false)}
                                        className="rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 transition hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Main Event Card */}
                <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    {/* Hero Image */}
                    <div className="relative h-64 w-full bg-slate-100 dark:bg-slate-800 sm:h-80">
                        {event.thumbnail && !imgError ? (
                            <img
                                src={event.thumbnail}
                                alt={event.title}
                                onError={() => setImgError(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
                                <ImageOff className="h-10 w-10" />
                                <span className="text-sm">No image available</span>
                            </div>
                        )}
                    </div>

                    {/* Details Body */}
                    <div className="p-6 sm:p-8">
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                            {matchedType ? (
                                <Link
                                    href={`/category/${matchedType.slug}`}
                                    className="inline-flex items-center rounded-full bg-[#eaf7f4] px-3 py-1 text-xs font-semibold text-[#159b7d] transition hover:bg-[#159b7d] hover:text-white dark:bg-teal-900/30 dark:text-teal-300 dark:hover:bg-teal-600 dark:hover:text-white"
                                >
                                    {typeLabel}
                                </Link>
                            ) : (
                                <span className="inline-flex items-center rounded-full bg-[#eaf7f4] px-3 py-1 text-xs font-semibold text-[#159b7d] dark:bg-teal-900/30 dark:text-teal-300">
                                    {typeLabel}
                                </span>
                            )}

                            <span
                                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                                    upcoming
                                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                                }`}
                            >
                                {upcoming ? "Upcoming" : "Past Event"}
                            </span>
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                            {event.title}
                        </h1>

                        {/* Key Metadata */}
                        <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-[#f8f9fb] p-4 dark:border-slate-800 dark:bg-slate-800/50 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="flex items-start gap-3">
                                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#269b90]" />
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Event Date
                                    </p>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                        {formatEventDate(event.date)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#269b90]" />
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Location
                                    </p>
                                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                        {event.location}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#269b90]" />
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Organizer
                                    </p>
                                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                                        {event.email || "Community Organizer"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#269b90]" />
                                <div>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Volunteers Joined
                                    </p>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                        {joinedCount}{" "}
                                        {joinedCount === 1
                                            ? "Volunteer"
                                            : "Volunteers"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Join Event Action */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                            {isOwner ? (
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                                    You are the organizer of this event. Use the
                                    Edit or Delete buttons above to manage it.
                                </p>
                            ) : alreadyJoined ? (
                                <>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                                        <span>
                                            You have joined this event!
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        disabled={joining}
                                        onClick={handleCancelJoin}
                                        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-60 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/50"
                                    >
                                        {joining ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <XCircle className="h-4 w-4" />
                                        )}
                                        {joining
                                            ? "Cancelling..."
                                            : "Cancel Join"}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        Want to volunteer and support this
                                        community drive?
                                    </p>

                                    <button
                                        type="button"
                                        disabled={joining || sessionPending}
                                        onClick={handleJoinEvent}
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e] disabled:opacity-60"
                                    >
                                        {joining ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            <UserPlus className="h-4 w-4" />
                                        )}
                                        {joining ? "Joining..." : "Join Event"}
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <div className="mt-7">
                            <h2 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                About This Event
                            </h2>
                            <p className="whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                                {event.description}
                            </p>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default EventDetails;

