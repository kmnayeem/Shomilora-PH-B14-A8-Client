export interface IJoinedUser {
  email: string;
  name?: string;
  joinedAt?: string;
}

export interface IEvent {
    _id: string;
    id?: string;
    title: string;
    type: string;
    date: string;
    location: string;
    area?: string;
    thumbnail: string;
    description: string;
    email: string;
    joinedUsers?: (IJoinedUser | string)[];
    createdAt?: string;
}

export interface IEventType {
  name: string;
  slug: string;
}

export const eventTypes: IEventType[] = [
  { name: "Donation", slug: "donation" },
  { name: "Cleanup", slug: "cleanup" },
  { name: "Plantation", slug: "plantation" },
  { name: "Winter Relief", slug: "winter-relief" },
  { name: "Food Drive", slug: "food-drive" },
  { name: "Health Camp", slug: "health-camp" },
  { name: "Education", slug: "education" },
];

// // Check if a user has already joined an event
export function hasUserJoined(event: IEvent, userEmail?: string) {
  if (!userEmail || !Array.isArray(event.joinedUsers)) return false;
  const target = userEmail.trim().toLowerCase();

  return event.joinedUsers.some((item) => {
    const email = typeof item === "string" ? item : item.email;
    return (email || "").trim().toLowerCase() === target;
  });
}

// Find an event type by its slug or name
// export function findEventType(value?: string) {
//     if (!value) return undefined;
//     const lower = value.toLowerCase();
//     return eventTypes.find(
//         (item) =>
//             item.slug.toLowerCase() === lower ||
//             item.name.toLowerCase() === lower
//     );
// }

// export const API_URL =
//     process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// // Get event ID from MongoDB (_id)
// export function getEventId(event: IEvent) {
//     return event._id || event.id || "";
// }

// // Get today's date in YYYY-MM-DD format
// export function getTodayDateString() {
//     return new Date().toLocaleDateString("en-CA");
// }

// // Clean a date string into YYYY-MM-DD format
// export function normalizeEventDate(dateStr?: string) {
//     if (!dateStr) return "";
//     return dateStr.slice(0, 10);
// }

// // Check if an event is today or in the future
// export function isUpcomingEvent(dateStr?: string) {
//     if (!dateStr) return false;
//     const eventDate = normalizeEventDate(dateStr);
//     const today = getTodayDateString();
//     return eventDate >= today;
// }

// // Format date nicely (example: Dec 4, 2026)
// export function formatEventDate(dateStr?: string) {
//     if (!dateStr) return "Date TBD";
//     const cleanDate = normalizeEventDate(dateStr);
//     const date = new Date(cleanDate + "T00:00:00");
//     if (isNaN(date.getTime())) return dateStr;
//     return date.toLocaleDateString("en-US", {
//         month: "short",
//         day: "numeric",
//         year: "numeric",
//     });
// }



export const API_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// Find Event Type
export function findEventType(value?: string) {
  if (!value) {
    return undefined;
  }

  const event = eventTypes.find((item) => {
    return (
      item.slug.toLowerCase() === value.toLowerCase() ||
      item.name.toLowerCase() === value.toLowerCase()
    );
  });

  return event;
}

// Get Event ID
export function getEventId(event: IEvent) {
  if (event._id) {
    return event._id;
  }

  if (event.id) {
    return event.id;
  }

  return "";
}

// Get Today's Date
export function getTodayDateString() {
  const today = new Date();

  return today.toLocaleDateString("en-CA");
}

// Normalize Event Date into YYYY-MM-DD regardless of DB format
export function normalizeEventDate(date?: string) {
  if (!date) {
    return "";
  }

  const trimmed = date.trim();

  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }

  const parsed = new Date(trimmed);

  if (isNaN(parsed.getTime())) {
    return "";
  }

  return parsed.toLocaleDateString("en-CA");
}

// Check Upcoming Event
export function isUpcomingEvent(date?: string) {
  if (!date) {
    return false;
  }

  const eventDate = normalizeEventDate(date);
  const today = getTodayDateString();

  if (eventDate >= today) {
    return true;
  }

  return false;
}

// Format Event Date
export function formatEventDate(date?: string) {
  if (!date) {
    return "Date TBD";
  }

  const cleanDate = normalizeEventDate(date);
  const formattedDate = new Date(cleanDate + "T00:00:00");

  if (isNaN(formattedDate.getTime())) {
    return date;
  }

  return formattedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Check Past Event
export function isPastEvent(date?: string) {
  if (!date) {
    return false;
  }

  const eventDate = normalizeEventDate(date);
  const today = getTodayDateString();

  return Boolean(eventDate && eventDate < today);
}

// Count Joined Volunteers
export function getJoinedUsersCount(event: IEvent) {
  if (!Array.isArray(event.joinedUsers)) {
    return 0;
  }

  return event.joinedUsers.length;
}

// Sort Events by Date (missing/invalid dates go at the end)
export function sortEventsByDate(
  events: IEvent[],
  order: "asc" | "desc" = "asc"
) {
  return [...events].sort((a, b) => {
    const dateA = normalizeEventDate(a.date);
    const dateB = normalizeEventDate(b.date);

    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;

    if (order === "desc") {
      return dateB.localeCompare(dateA);
    }

    return dateA.localeCompare(dateB);
  });
}

// Filter events by category and search query, then sort chronologically
export function filterAndSortEvents(
  events: IEvent[],
  selectedCategory: string,
  searchQuery: string
) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = events.filter((event) => {
    // 1. Category filter
    if (selectedCategory && selectedCategory !== "all") {
      const eventType = findEventType(event.type);
      const activeType = findEventType(selectedCategory);

      if (eventType && activeType) {
        if (eventType.slug !== activeType.slug) return false;
      } else if (
        (event.type || "").trim().toLowerCase() !==
        selectedCategory.trim().toLowerCase()
      ) {
        return false;
      }
    }

    // 2. Search filter (matches title, area, or location)
    if (query) {
      const titleMatch = (event.title || "").toLowerCase().includes(query);
      const locationMatch = (event.location || "").toLowerCase().includes(query);
      const areaMatch = (event.area || "").toLowerCase().includes(query);

      if (!titleMatch && !locationMatch && !areaMatch) {
        return false;
      }
    }

    return true;
  });

  // 3. Sort matching results chronologically (earliest to latest)
  return sortEventsByDate(filtered, "asc");
}

