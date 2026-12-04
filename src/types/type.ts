
export interface IEvent {
    id: string;
    title: string;
    type: string;
    date: string;
    location: string;
    thumbnail: string;
    description: string;
    email: string;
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
