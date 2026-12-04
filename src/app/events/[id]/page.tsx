import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import EventDetails from "@/components/EventDetails";

async function EventDetailsLoader({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <EventDetails eventId={id} />;
}

export default function EventDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] dark:bg-slate-950">
                    <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
                </div>
            }
        >
            <EventDetailsLoader params={params} />
        </Suspense>
    );
}

