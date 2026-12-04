import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import UpdateEvent from "@/components/UpdateEvent";

async function EditEventLoader({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <UpdateEvent eventId={id} />;
}

export default function EditEventPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-background">
                    <Loader2 className="h-9 w-9 animate-spin text-primary" />
                </div>
            }
        >
            <EditEventLoader params={params} />
        </Suspense>
    );
}

