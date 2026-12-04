"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
    AlertCircle,
    ArrowLeft,
    Image as ImageIcon,
    Loader2,
    Mail,
    MapPin,
    Save,
    ShieldAlert,
    Sparkles,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import {
    API_URL,
    IEvent,
    eventTypes,
    findEventType,
    getEventId,
    getTodayDateString,
    normalizeEventDate,
} from "@/types/type";

interface UpdateEventProps {
    eventId: string;
    initialEvent?: IEvent;
}

function resolveEventTypeValue(rawType?: string): string {
    if (!rawType) return eventTypes[0].name;
    const match = findEventType(rawType);
    return match ? match.name : rawType;
}

const UpdateEvent = ({ eventId, initialEvent }: UpdateEventProps) => {
    const router = useRouter();
    const { data: session, isPending: sessionPending } = useSession();
    const user = session?.user;

    const [event, setEvent] = useState<IEvent | null>(initialEvent ?? null);
    const [loadingEvent, setLoadingEvent] = useState(!initialEvent);
    const [loadError, setLoadError] = useState("");

    const [title, setTitle] = useState(initialEvent?.title || "");
    const [type, setType] = useState(
        resolveEventTypeValue(initialEvent?.type)
    );
    const [date, setDate] = useState(
        normalizeEventDate(initialEvent?.date)
    );
    const [location, setLocation] = useState(initialEvent?.location || "");
    const [thumbnail, setThumbnail] = useState(initialEvent?.thumbnail || "");
    const [description, setDescription] = useState(
        initialEvent?.description || ""
    );

    const [imgPreviewError, setImgPreviewError] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const today = getTodayDateString();

    const populateFields = useCallback((loaded: IEvent) => {
        setEvent(loaded);
        setTitle(loaded.title || "");
        setType(resolveEventTypeValue(loaded.type));
        setDate(normalizeEventDate(loaded.date));
        setLocation(loaded.location || "");
        setThumbnail(loaded.thumbnail || "");
        setDescription(loaded.description || "");
        setImgPreviewError(false);
    }, []);

    const handleRetry = useCallback(() => {
        setLoadingEvent(true);
        setLoadError("");
        setReloadKey((prev) => prev + 1);
    }, []);

    useEffect(() => {
        if (initialEvent) return;

        let cancelled = false;

        async function loadEvent() {
            if (!eventId) {
                await Promise.resolve();
                if (!cancelled) {
                    setLoadError("Invalid event ID.");
                    setLoadingEvent(false);
                }
                return;
            }

            try {
                const res = await fetch(`${API_URL}/events/${eventId}`, {
                    cache: "no-store",
                });

                const data = await res.json().catch(() => ({}));

                if (!res.ok) {
                    throw new Error(data.message || "Failed to load event.");
                }

                if (!cancelled) {
                    populateFields(data as IEvent);
                    setLoadError("");
                }
            } catch (err) {
                console.error("Load Event Error:", err);
                if (!cancelled) {
                    setLoadError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load event details."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoadingEvent(false);
                }
            }
        }

        loadEvent();

        return () => {
            cancelled = true;
        };
    }, [eventId, initialEvent, populateFields, reloadKey]);

    const resolvedId = event ? getEventId(event) : eventId;
    const isOwner =
        Boolean(user?.email) &&
        Boolean(event?.email) &&
        user!.email.toLowerCase() === event!.email.toLowerCase();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError("");

        if (!user?.email) {
            const msg = "Please sign in to update an event.";
            setFormError(msg);
            toast.error(msg);
            return;
        }

        if (!isOwner) {
            const msg = "You can only update events that you created.";
            setFormError(msg);
            toast.error(msg);
            return;
        }

        const trimmedTitle = title.trim();
        const trimmedLocation = location.trim();
        const trimmedThumbnail = thumbnail.trim();
        const trimmedDescription = description.trim();
        const currentToday = getTodayDateString();

        if (
            !trimmedTitle ||
            !type.trim() ||
            !date ||
            !trimmedLocation ||
            !trimmedThumbnail ||
            !trimmedDescription
        ) {
            const msg = "Please fill in all required fields.";
            setFormError(msg);
            toast.error(msg);
            return;
        }

        try {
            new URL(trimmedThumbnail);
        } catch {
            const msg = "Please enter a valid thumbnail image URL.";
            setFormError(msg);
            toast.error(msg);
            return;
        }

        if (date < currentToday) {
            const msg = "Past date is not allowed!";
            setFormError(msg);
            toast.error(msg);
            return;
        }

        setSubmitting(true);

        try {
            const payload = {
                title: trimmedTitle,
                type: type.trim(),
                date,
                location: trimmedLocation,
                thumbnail: trimmedThumbnail,
                description: trimmedDescription,
            };

            const res = await fetch(`${API_URL}/events/${resolvedId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(result.message || "Failed to update event.");
            }

            if (result.matchedCount === 0) {
                throw new Error("Event not found.");
            }

            toast.success("Event updated successfully!");
            router.push(`/events/${resolvedId}`);
            router.refresh();
        } catch (err) {
            console.error("Update Event Error:", err);
            const msg =
                err instanceof Error ? err.message : "Failed to update event.";
            setFormError(msg);
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    if (sessionPending || loadingEvent) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-[#f5f7fa] px-4 dark:bg-slate-950">
                <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Loading event editor...
                </p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] px-4 dark:bg-slate-950">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <AlertCircle className="mx-auto h-10 w-10 text-[#269b90]" />
                    <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                        Sign In Required
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Please sign in to update your event.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <Link
                            href={`/events/${eventId}`}
                            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            Back to Event
                        </Link>
                        <Link
                            href="/signin"
                            className="rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            Go to Sign In
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (loadError || !event) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] px-4 dark:bg-slate-950">
                <div className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900/50 dark:bg-slate-900">
                    <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
                    <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                        Unable to Load Event
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {loadError || "Event could not be found."}
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                        <Link
                            href="/events"
                            className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            Back to Events
                        </Link>
                        <button
                            type="button"
                            onClick={handleRetry}
                            className="rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!isOwner) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] px-4 dark:bg-slate-950">
                <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm dark:border-amber-900/50 dark:bg-slate-900">
                    <ShieldAlert className="mx-auto h-10 w-10 text-amber-500" />
                    <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                        Access Restricted
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Only the event creator can edit or delete this event.
                    </p>
                    <Link
                        href={`/events/${resolvedId}`}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Event Details
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f5f7fa] px-4 py-10 transition-colors duration-300 dark:bg-slate-950">
            <div className="mx-auto w-full max-w-[620px]">
                <Link
                    href={`/events/${resolvedId}`}
                    className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#159b7d] dark:text-slate-300 dark:hover:text-teal-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Event Details
                </Link>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                    {/* Header */}
                    <div className="mb-7">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf7f4] px-3 py-1 text-xs font-semibold text-[#269b90] dark:bg-teal-900/30 dark:text-teal-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            Social Service Drive
                        </span>

                        <h1 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                            Update Community Event
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
                            Update your event information and details.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Title */}
                        <div>
                            <label
                                htmlFor="update-title"
                                className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                            >
                                Event Title <span className="text-red-500">*</span>
                            </label>

                            <input
                                id="update-title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter event title"
                                required
                                className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                        </div>

                        {/* Type and Date */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="update-type"
                                    className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                                >
                                    Event Type <span className="text-red-500">*</span>
                                </label>

                                <select
                                    id="update-type"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                >
                                    {eventTypes.map((item) => (
                                        <option key={item.slug} value={item.name}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="update-date"
                                    className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                                >
                                    Event Date <span className="text-red-500">*</span>
                                </label>

                                <input
                                    id="update-date"
                                    type="date"
                                    value={date}
                                    min={today}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />

                                <p className="mt-1 text-[11px] text-gray-400 dark:text-slate-500">
                                    Dates must be today or later.
                                </p>
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <label
                                htmlFor="update-location"
                                className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                            >
                                Location / Venue <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                                <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

                                <input
                                    id="update-location"
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="Enter event location"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        {/* Thumbnail */}
                        <div>
                            <label
                                htmlFor="update-thumbnail"
                                className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                            >
                                Thumbnail Image URL{" "}
                                <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                                <ImageIcon className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

                                <input
                                    id="update-thumbnail"
                                    type="url"
                                    value={thumbnail}
                                    onChange={(e) => {
                                        setThumbnail(e.target.value);
                                        setImgPreviewError(false);
                                    }}
                                    placeholder="https://images.unsplash.com/..."
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            {thumbnail && !imgPreviewError && (
                                <img
                                    src={thumbnail}
                                    alt="Event preview"
                                    onError={() => setImgPreviewError(true)}
                                    className="mt-3 h-40 w-full rounded-xl border border-gray-200 object-cover dark:border-slate-700"
                                />
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="update-description"
                                className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200"
                            >
                                Event Description{" "}
                                <span className="text-red-500">*</span>
                            </label>

                            <textarea
                                id="update-description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={5}
                                placeholder="Write event description..."
                                required
                                className="w-full resize-y rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            />
                        </div>

                        {/* Organizer Email (read-only) */}
                        <div className="rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <label
                                    htmlFor="update-organizerEmail"
                                    className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400"
                                >
                                    <Mail className="h-4 w-4" />
                                    Organizer Email:
                                </label>

                                <input
                                    id="update-organizerEmail"
                                    type="email"
                                    value={event.email || user.email}
                                    readOnly
                                    disabled
                                    className="min-w-0 flex-1 bg-transparent text-right text-xs font-medium text-gray-700 outline-none dark:text-slate-300"
                                />
                            </div>
                        </div>

                        {/* Form Error */}
                        {formError && (
                            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>{formError}</span>
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex flex-col-reverse gap-3 sm:flex-row">
                            <Link
                                href={`/events/${resolvedId}`}
                                className="inline-flex w-full items-center justify-center rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:w-1/3"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#269b90] py-3 text-sm font-semibold text-white transition hover:bg-[#20877e] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4" />
                                        Update Event
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdateEvent;
