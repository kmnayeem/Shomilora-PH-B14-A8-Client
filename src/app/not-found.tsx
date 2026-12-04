import Link from "next/link";
import { Compass, Home, SearchX } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-[75vh] items-center justify-center bg-background px-4 py-12 transition-colors duration-300">
            <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                    <SearchX className="h-7 w-7" />
                </span>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
                    404 Error
                </p>

                <h1 className="mt-2 text-2xl font-extrabold text-heading">
                    Oops! This page doesn&apos;t exist.
                </h1>

                <p className="mt-2 text-sm text-foreground">
                    The page you are looking for does not exist or may have been
                    moved.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 dark:text-[#090909]"
                    >
                        <Home className="h-4 w-4" />
                        Back to Homepage
                    </Link>

                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                    >
                        <Compass className="h-4 w-4" />
                        Browse Events
                    </Link>
                </div>
            </div>
        </div>
    );
}
