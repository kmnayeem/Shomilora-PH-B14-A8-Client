import Link from "next/link";
import { Compass, Home, SearchX } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-[75vh] items-center justify-center bg-[#f5f7fa] px-4 py-12 transition-colors duration-300 dark:bg-slate-950">
            <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-[#159b7d] dark:bg-teal-900/30 dark:text-teal-300">
                    <SearchX className="h-7 w-7" />
                </span>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#159b7d] dark:text-teal-400">
                    404 Error
                </p>

                <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                    Oops! Page Not Found
                </h1>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    The page you are looking for does not exist or may have been
                    moved.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#20877e]"
                    >
                        <Home className="h-4 w-4" />
                        Back to Homepage
                    </Link>

                    <Link
                        href="/events"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        <Compass className="h-4 w-4" />
                        Browse Events
                    </Link>
                </div>
            </div>
        </div>
    );
}
