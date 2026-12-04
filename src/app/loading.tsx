import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-[#f5f7fa] px-4 dark:bg-slate-950">
            <Loader2 className="h-9 w-9 animate-spin text-[#269b90]" />
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Loading Shomilora...
            </p>
        </div>
    );
}
