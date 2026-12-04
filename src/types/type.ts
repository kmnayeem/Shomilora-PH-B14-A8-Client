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

// Normalize Event Date
export function normalizeEventDate(date?: string) {
  if (!date) {
    return "";
  }

  return date.slice(0, 10);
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

