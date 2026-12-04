import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import AllEvents from "@/components/AllEvents";

async function CategoryEventsLoader({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    return (
        <div className="min-h-screen bg-white dark:bg-slate-900">
            <AllEvents categorySlug={slug} />
        </div>
    );
}

export default function CategoryPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[70vh] items-center justify-center bg-white dark:bg-slate-900">
                    <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
                </div>
            }
        >
            <CategoryEventsLoader params={params} />
        </Suspense>
    );
}

