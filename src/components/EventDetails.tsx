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
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import {
    API_URL,
    IEvent,
    findEventType,
    formatEventDate,
    getEventId,
    getTodayDateString,
    hasUserJoined,
    isUpcomingEvent,
    normalizeEventDate,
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
        if (sessionPending) return;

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
                const token = userEmail ? await getTokenFromClient() : undefined;

                const res = await fetch(`${API_URL}/events/${eventId}`, {
                    cache: "no-store",
                    headers: token
                        ? {
                              authorization: `Bearer ${token}`,
                          }
                        : undefined,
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
    }, [eventId, reloadKey, sessionPending, userEmail]);

    const resolvedId = event ? getEventId(event) : eventId;
    const user = session?.user;
    const isOwner =
        !sessionPending &&
        Boolean(userEmail) &&
        Boolean(event?.email) &&
        event!.email.trim().toLowerCase() === userEmail.trim();
    const alreadyJoined = Boolean(event && hasUserJoined(event, userEmail));
    const eventDate = normalizeEventDate(event?.date);
    const isCompleted = Boolean(eventDate && eventDate < getTodayDateString());
    const joinedCount = Array.isArray(event?.joinedUsers)
        ? event.joinedUsers.length
        : 0;

    const handleJoinEvent = async () => {
        if (sessionPending) return;

        if (!user?.email) {
            router.push("/signin?error=auth_required");
            return;
        }

        if (isCompleted) {
            toast.error("Completed events cannot be joined.");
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
            const token = await getTokenFromClient();

            if (!token) {
                throw new Error("Authentication required. Please sign in again.");
            }

            const res = await fetch(`${API_URL}/events/${resolvedId}/join`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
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
            const token = await getTokenFromClient();

            if (!token) {
                throw new Error("Authentication required. Please sign in again.");
            }

            const res = await fetch(`${API_URL}/events/${resolvedId}/join`, {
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
            const token = await getTokenFromClient();

            if (!token) {
                throw new Error("Authentication required. Please sign in again.");
            }

            const res = await fetch(`${API_URL}/events/${resolvedId}`, {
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
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-background px-4">
                <Loader2 className="h-9 w-9 animate-spin text-primary" />
                <p className="text-sm font-medium text-foreground">
                    Loading event details...
                </p>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-12">
                <div className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-card p-8 text-center shadow-sm">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                        <AlertCircle className="h-6 w-6" />
                    </span>

                    <h1 className="mt-4 text-xl font-bold text-heading">
                        Event Not Available
                    </h1>

                    <p className="mt-2 text-sm text-foreground">
                        {error || "We could not find the event you requested."}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Events
                        </Link>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#101B17]"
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
        <div className="min-h-screen bg-background px-4 py-10 transition-colors duration-300 sm:px-6">
            <div className="mx-auto max-w-4xl">
                {/* Back Navigation */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition hover:text-primary"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Upcoming Events
                    </Link>

                    {isOwner && (
                        <div className="flex flex-wrap items-center gap-2">
                            <Link
                                href={`/events/${resolvedId}/edit`}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#101B17]"
                            >
                                <Pencil className="h-4 w-4" />
                                Edit Event
                            </Link>

                            {!confirmDelete ? (
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(true)}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-400"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete Event
                                </button>
                            ) : (
                                <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5">
                                    <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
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
                                        className="rounded-lg px-2 py-1 text-xs font-semibold text-foreground transition hover:bg-card"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Main Event Card */}
                <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    {/* Hero Image */}
                    <div className="relative h-64 w-full bg-secondary sm:h-80">
                        {event.thumbnail && !imgError ? (
                            <img
                                src={event.thumbnail}
                                alt={event.title}
                                onError={() => setImgError(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-foreground">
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
                                    className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white dark:hover:text-[#101B17]"
                                >
                                    {typeLabel}
                                </Link>
                            ) : (
                                <span className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                                    {typeLabel}
                                </span>
                            )}

                            <span
                                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                                    upcoming
                                        ? "bg-primary/15 text-primary"
                                        : "bg-secondary text-foreground"
                                }`}
                            >
                                {upcoming ? "Upcoming" : "Past Event"}
                            </span>
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-heading sm:text-3xl">
                            {event.title}
                        </h1>

                        {/* Key Metadata */}
                        <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-border bg-secondary/45 p-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="flex items-start gap-3">
                                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                <div>
                                    <p className="text-xs font-medium text-foreground">
                                        Event Date
                                    </p>
                                    <p className="text-sm font-semibold text-heading">
                                        {formatEventDate(event.date)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-foreground">
                                        Location
                                    </p>
                                    <p className="truncate text-sm font-semibold text-heading">
                                        {event.location}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-foreground">
                                        Organizer
                                    </p>
                                    <p className="truncate text-sm font-semibold text-heading">
                                        {event.email || "Community Organizer"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Users className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                <div>
                                    <p className="text-xs font-medium text-foreground">
                                        Volunteers Joined
                                    </p>
                                    <p className="text-sm font-semibold text-heading">
                                        {joinedCount}{" "}
                                        {joinedCount === 1
                                            ? "Volunteer"
                                            : "Volunteers"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Join Event Action */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-secondary/45 p-4">
                            {isCompleted ? (
                                <p className="text-sm font-medium text-foreground">
                                    This event has already been completed and is
                                    no longer open for joining.
                                </p>
                            ) : isOwner ? (
                                <p className="text-sm font-medium text-foreground">
                                    You are the organizer of this event. Use the
                                    Edit or Delete buttons above to manage it.
                                </p>
                            ) : alreadyJoined ? (
                                <>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                                        <span>
                                            You have joined this event!
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        disabled={joining}
                                        onClick={handleCancelJoin}
                                        className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-400"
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
                                    <p className="text-sm text-foreground">
                                        Want to volunteer and support this
                                        community drive?
                                    </p>

                                    <button
                                        type="button"
                                        disabled={joining || sessionPending}
                                        onClick={handleJoinEvent}
                                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60 dark:text-[#101B17]"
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
                            <h2 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-primary">
                                About This Event
                            </h2>
                            <p className="whitespace-pre-line text-sm leading-7 text-foreground sm:text-base">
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

