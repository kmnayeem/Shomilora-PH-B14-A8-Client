import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 bg-background px-4">
            <Loader2 className="h-9 w-9 animate-spin text-primary" />
            <p className="text-sm font-medium text-foreground">
                Loading Shomilora...
            </p>
        </div>
    );
}
