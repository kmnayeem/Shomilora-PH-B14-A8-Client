"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    CalendarDays,
    MapPin,
    ArrowRight,
    Pencil,
    Trash2,
    XCircle,
    ImageOff,
} from "lucide-react";
import {
    IEvent,
    findEventType,
    formatEventDate,
    getEventId,
} from "@/types/type";

interface EventCardProps {
    event: IEvent;
    isOwner?: boolean;
    onCancelJoin?: (eventId: string) => void;
    isCancelling?: boolean;
    onDeleteClick?: (event: IEvent) => void;
    isDeleting?: boolean;
}

const EventCard = ({
    event,
    isOwner = false,
    onCancelJoin,
    isCancelling = false,
    onDeleteClick,
    isDeleting = false,
}: EventCardProps) => {
    const [imgError, setImgError] = useState(false);
    const eventId = getEventId(event);
    const matchedType = findEventType(event.type);
    const typeLabel = matchedType ? matchedType.name : event.type || "Community";
    const formattedDate = formatEventDate(event.date);

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 dark:border-slate-700/80 dark:bg-slate-800/60 dark:hover:border-teal-800">
            {/* Thumbnail */}
            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-900">
                {event.thumbnail && !imgError ? (
                    <img
                        src={event.thumbnail}
                        alt={event.title}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
                        <ImageOff className="h-8 w-8" />
                        <span className="text-xs font-medium">No preview available</span>
                    </div>
                )}

                {/* Event Type Badge */}
                {matchedType ? (
                    <Link
                        href={`/category/${matchedType.slug}`}
                        className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#159b7d] shadow-sm backdrop-blur transition hover:bg-[#159b7d] hover:text-white dark:bg-slate-900/90 dark:text-teal-300 dark:hover:bg-teal-600 dark:hover:text-white"
                    >
                        {typeLabel}
                    </Link>
                ) : (
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#159b7d] shadow-sm backdrop-blur dark:bg-slate-900/90 dark:text-teal-300">
                        {typeLabel}
                    </span>
                )}
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-5">
                {/* Date */}
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#269b90] dark:text-teal-400">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                    <span>{formattedDate}</span>
                </div>

                {/* Title */}
                <h3 className="mb-2 line-clamp-2 min-h-[3rem] text-lg font-bold leading-6 tracking-tight text-slate-900 dark:text-white">
                    {event.title}
                </h3>

                {/* Location */}
                <div className="mb-5 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                    <span className="truncate">{event.location}</span>
                </div>

                {/* Actions pinned to bottom for consistent card height */}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    <Link
                        href={eventId ? `/events/${eventId}` : "/events"}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#269b90] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e]"
                    >
                        View Event
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>

                    {onCancelJoin && eventId && (
                        <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => onCancelJoin(eventId)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-60 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/50"
                        >
                            <XCircle className="h-4 w-4" />
                            <span>
                                {isCancelling ? "Cancelling..." : "Cancel Join"}
                            </span>
                        </button>
                    )}

                    {isOwner && eventId && (
                        <Link
                            href={`/events/${eventId}/edit`}
                            aria-label={`Edit ${event.title}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-[#159b7d] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-700 dark:hover:bg-slate-800"
                        >
                            <Pencil className="h-4 w-4" />
                            <span>Edit</span>
                        </Link>
                    )}

                    {onDeleteClick && (
                        <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => onDeleteClick(event)}
                            aria-label={`Delete ${event.title}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 disabled:opacity-60 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/50"
                        >
                            <Trash2 className="h-4 w-4" />
                            <span>{isDeleting ? "Deleting..." : "Delete"}</span>
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
};

export default EventCard;
