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
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl">
            {/* Thumbnail */}
            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-secondary">
                {event.thumbnail && !imgError ? (
                    <img
                        src={event.thumbnail}
                        alt={event.title}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-foreground">
                        <ImageOff className="h-8 w-8" />
                        <span className="text-xs font-medium">No preview available</span>
                    </div>
                )}

                {/* Event Type Badge */}
                {matchedType ? (
                    <Link
                        href={`/category/${matchedType.slug}`}
                        className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur transition hover:bg-primary hover:text-white dark:hover:text-[#101B17]"
                    >
                        {typeLabel}
                    </Link>
                ) : (
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
                        {typeLabel}
                    </span>
                )}
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-5">
                {/* Date */}
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                    <span>{formattedDate}</span>
                </div>

                {/* Title */}
                <h3 className="mb-2 line-clamp-2 min-h-[3rem] text-lg font-bold leading-6 tracking-tight text-heading">
                    {event.title}
                </h3>

                {/* Location */}
                <div className="mb-5 flex items-center gap-1.5 text-sm text-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">{event.location}</span>
                </div>

                {/* Actions pinned to bottom for consistent card height */}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    <Link
                        href={eventId ? `/events/${eventId}` : "/events"}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#101B17]"
                    >
                        View Event
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>

                    {onCancelJoin && eventId && (
                        <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => onCancelJoin(eventId)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-400"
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
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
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
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-400"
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
