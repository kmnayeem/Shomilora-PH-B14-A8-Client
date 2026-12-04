// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import {
//     CalendarDays,
//     MapPin,
//     ArrowRight,
//     Pencil,
//     Trash2,
//     XCircle,
//     ImageOff,
// } from "lucide-react";
// import {
//     IEvent,
//     findEventType,
//     formatEventDate,
//     getEventId,
// } from "@/types/type";

// interface EventCardProps {
//     event: IEvent;
//     isOwner?: boolean;
//     onCancelJoin?: (eventId: string) => void;
//     isCancelling?: boolean;
//     onDeleteClick?: (event: IEvent) => void;
//     isDeleting?: boolean;
// }

// const EventCard = ({
//     event,
//     isOwner = false,
//     onCancelJoin,
//     isCancelling = false,
//     onDeleteClick,
//     isDeleting = false,
// }: EventCardProps) => {
//     const [imgError, setImgError] = useState(false);
//     const eventId = getEventId(event);
//     const matchedType = findEventType(event.type);
//     const typeLabel = matchedType ? matchedType.name : event.type || "Community";
//     const formattedDate = formatEventDate(event.date);

//     return (
//         <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl">
//             {/* Thumbnail */}
//             <div className="relative h-48 w-full shrink-0 overflow-hidden bg-secondary">
//                 {event.thumbnail && !imgError ? (
//                     <img
//                         src={event.thumbnail}
//                         alt={event.title}
//                         onError={() => setImgError(true)}
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                     />
//                 ) : (
//                     <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-foreground">
//                         <ImageOff className="h-8 w-8" />
//                         <span className="text-xs font-medium">No preview available</span>
//                     </div>
//                 )}

//                 {/* Event Type Badge */}
//                 {matchedType ? (
//                     <Link
//                         href={`/category/${matchedType.slug}`}
//                         className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur transition hover:bg-primary hover:text-white dark:hover:text-[#101B17]"
//                     >
//                         {typeLabel}
//                     </Link>
//                 ) : (
//                     <span className="absolute left-3 top-3 inline-flex items-center rounded-full border border-border bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur">
//                         {typeLabel}
//                     </span>
//                 )}
//             </div>

//             {/* Card Content */}
//             <div className="flex flex-1 flex-col p-5">
//                 {/* Date */}
//                 <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
//                     <CalendarDays className="h-3.5 w-3.5 shrink-0" />
//                     <span>{formattedDate}</span>
//                 </div>

//                 {/* Title */}
//                 <h3 className="mb-2 line-clamp-2 min-h-[3rem] text-lg font-bold leading-6 tracking-tight text-heading">
//                     {event.title}
//                 </h3>

//                 {/* Location */}
//                 <div className="mb-5 flex items-center gap-1.5 text-sm text-foreground">
//                     <MapPin className="h-4 w-4 shrink-0 text-primary" />
//                     <span className="truncate">{event.location}</span>
//                 </div>

//                 {/* Actions pinned to bottom for consistent card height */}
//                 <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
//                     <Link
//                         href={eventId ? `/events/${eventId}` : "/events"}
//                         className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:text-[#101B17]"
//                     >
//                         View Event
//                         <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//                     </Link>

//                     {onCancelJoin && eventId && (
//                         <button
//                             type="button"
//                             disabled={isCancelling}
//                             onClick={() => onCancelJoin(eventId)}
//                             className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-400"
//                         >
//                             <XCircle className="h-4 w-4" />
//                             <span>
//                                 {isCancelling ? "Cancelling..." : "Cancel Join"}
//                             </span>
//                         </button>
//                     )}

//                     {isOwner && eventId && (
//                         <Link
//                             href={`/events/${eventId}/edit`}
//                             aria-label={`Edit ${event.title}`}
//                             className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
//                         >
//                             <Pencil className="h-4 w-4" />
//                             <span>Edit</span>
//                         </Link>
//                     )}

//                     {onDeleteClick && (
//                         <button
//                             type="button"
//                             disabled={isDeleting}
//                             onClick={() => onDeleteClick(event)}
//                             aria-label={`Delete ${event.title}`}
//                             className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-60 dark:text-rose-400"
//                         >
//                             <Trash2 className="h-4 w-4" />
//                             <span>{isDeleting ? "Deleting..." : "Delete"}</span>
//                         </button>
//                     )}
//                 </div>
//             </div>
//         </article>
//     );
// };

// export default EventCard;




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

    const typeLabel = matchedType
        ? matchedType.name
        : event.type || "Community";

    const formattedDate = formatEventDate(event.date);

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">

            {/* Thumbnail */}
            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-secondary">

                {event.thumbnail && !imgError ? (
                    <img
                        src={event.thumbnail}
                        alt={event.title}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-secondary text-muted-foreground">
                        <ImageOff className="h-8 w-8" />
                        <span className="text-xs font-medium">
                            No preview available
                        </span>
                    </div>
                )}

                {/* Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                {/* Category Badge */}
                <div className="absolute left-4 top-4">
                    {matchedType ? (
                        <Link
                            href={`/category/${matchedType.slug}`}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-xs font-bold text-gray-800 shadow-md backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-primary hover:text-white"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {typeLabel}
                        </Link>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/95 px-3 py-1.5 text-xs font-bold text-gray-800 shadow-md backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {typeLabel}
                        </span>
                    )}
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

                {/* Event Title */}
                <h3 className="mb-1.5 line-clamp-2 min-h-[3rem] text-lg font-bold leading-6 tracking-tight text-heading transition-colors duration-200 group-hover:text-primary">
                    {event.title}
                </h3>

                {/* Event Location */}
                <div className="mb-2 flex items-center gap-2 rounded-lg bg-secondary/60 px-3 py-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <MapPin className="h-4 w-4 text-primary" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Location
                        </p>

                        <p className="truncate text-sm font-medium text-foreground">
                            {event.location || "Location not specified"}
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="mb-2 border-t border-border/70" />

                {/* Action Buttons */}
                <div className="mt-0 flex flex-wrap items-center gap-1.5">

                    {/* View Event */}
                    <Link
                        href={eventId ? `/events/${eventId}` : "/events"}
                        className="group/btn inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:opacity-90 dark:text-[#101B17]"
                    >
                        View Event
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>

                    {/* Cancel Join */}
                    {onCancelJoin && eventId && (
                        <button
                            type="button"
                            disabled={isCancelling}
                            onClick={() => onCancelJoin(eventId)}
                            className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/5 px-2.5 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:text-rose-400"
                        >
                            <XCircle className="h-4 w-4" />
                            {isCancelling ? "Cancelling..." : "Cancel"}
                        </button>
                    )}

                    {/* Edit */}
                    {isOwner && eventId && (
                        <Link
                            href={`/events/${eventId}/edit`}
                            aria-label={`Edit ${event.title}`}
                            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1 rounded-lg border border-border bg-secondary/70 px-2.5 py-2 text-xs font-semibold text-heading transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                        >
                            <Pencil className="h-4 w-4" />
                            Edit
                        </Link>
                    )}

                    {/* Delete */}
                    {onDeleteClick && (
                        <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => onDeleteClick(event)}
                            aria-label={`Delete ${event.title}`}
                            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/5 px-2.5 py-2 text-xs font-semibold text-rose-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:text-rose-400"
                        >
                            <Trash2 className="h-4 w-4" />
                            {isDeleting ? "Deleting..." : "Delete"}
                        </button>
                    )}
                </div>
            </div>

            {/* Bottom Hover Accent */}
            <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full" />

        </article>
    );
};

export default EventCard;
