
"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { eventTypes } from "@/types/type";

interface EventFilterBarProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

const EventFilterBar = ({
    selectedCategory,
    onCategoryChange,
    searchQuery,
    onSearchChange,
}: EventFilterBarProps) => {
    const normalizedCategory =
        selectedCategory?.toLowerCase() || "all";

    const isAllActive =
        normalizedCategory === "all";

    return (
        <div className="mb-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Category Filter Buttons */}
            <div
                role="tablist"
                aria-label="Filter events by category"
                className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            >
                {/* All Category */}
                <button
                    type="button"
                    role="tab"
                    aria-selected={isAllActive}
                    onClick={() => onCategoryChange("all")}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                        isAllActive
                            ? "bg-primary text-white shadow-sm dark:text-[#090909]"
                            : "border border-border bg-card text-foreground hover:border-primary hover:text-primary"
                    }`}
                >
                    All
                </button>

                {/* Dynamic Categories */}
                {eventTypes.map((item) => {
                    const isActive =
                        normalizedCategory ===
                            item.slug.toLowerCase() ||
                        normalizedCategory ===
                            item.name.toLowerCase();

                    return (
                        <button
                            key={item.slug}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() =>
                                onCategoryChange(item.slug)
                            }
                            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                                isActive
                                    ? "bg-primary text-white shadow-sm dark:text-[#090909]"
                                    : "border border-border bg-card text-foreground hover:border-primary hover:text-primary"
                            }`}
                        >
                            {item.name}
                        </button>
                    );
                })}
            </div>

            {/* Search Bar */}
            <div className="relative w-full shrink-0 lg:w-72 xl:w-80">
                <div className="flex h-11 items-center rounded-full border border-border bg-card px-4 shadow-xs transition-all duration-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">

                    <Search className="h-4 w-4 shrink-0 text-foreground" />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) =>
                            onSearchChange(e.target.value)
                        }
                        placeholder="Search name or area..."
                        aria-label="Search events or areas"
                        className="h-full w-full bg-transparent pl-2.5 pr-2 text-sm text-heading outline-none placeholder:text-foreground/60"
                    />

                    {/* Clear Search */}
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => onSearchChange("")}
                            aria-label="Clear search"
                            className="rounded-full p-1 text-foreground transition hover:bg-secondary hover:text-heading"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventFilterBar;
