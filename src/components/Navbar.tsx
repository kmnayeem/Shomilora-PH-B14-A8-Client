"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Avatar, Dropdown } from "@heroui/react";

import {
    CalendarDays,
    Moon,
    Sun,
    LogIn,
    LogOut,
    CirclePlus,
    Settings,
    CircleCheck,
} from "lucide-react";

import { useSession, signOut } from "@/lib/auth-client";
import { useTheme } from "@/components/Theme";

import toast from "react-hot-toast";

import logo from "@/assets/Shomilora_Logo.png";

function NavbarContent() {
    const router = useRouter();
    const pathname = usePathname();

    const { data, isPending } = useSession();
    const { dark, toggleTheme } = useTheme();

    // Logout
    const handleLogout = async () => {
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    toast.success("Logout successful");
                    router.push("/");
                    router.refresh();
                },
            },
        });
    };

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-card/95 shadow-sm backdrop-blur transition-colors duration-300">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
                {/* Logo */}
                <Link
                    href="/"
                    className="flex cursor-pointer items-center gap-2 transition hover:opacity-90"
                >
                    <Image
                        src={logo}
                        alt="Shomilora"
                        width={42}
                        height={42}
                        priority
                        className="rounded-xl object-cover"
                    />

                    <div>
                        <h1 className="text-lg font-extrabold text-primary">
                            Shomilora
                        </h1>
                    </div>
                </Link>

                {/* Upcoming Events */}
                <Link
                    href="/events"
                    className={`flex items-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition sm:gap-2 sm:px-4 sm:text-sm ${
                        pathname === "/events" ||
                        pathname?.startsWith("/events/") ||
                        pathname?.startsWith("/category/")
                            ? "bg-secondary text-primary"
                            : "text-foreground hover:bg-secondary hover:text-primary"
                    }`}
                >
                    <CalendarDays size={17} />
                    <span className="whitespace-nowrap">
                        Upcoming Events
                    </span>
                </Link>

                {/* Right Side */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Theme Toggle */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/60 text-primary transition hover:bg-secondary dark:text-accent"
                    >
                        {dark ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )}
                    </button>

                    {/* Authentication */}
                    {isPending ? (
                        <div
                            role="status"
                            aria-label="Loading user session"
                            className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"
                        />
                    ) : data?.user ? (
                        <Dropdown>
                            {/* Profile Avatar */}
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    aria-label="Open profile menu"
                                    className="flex h-9 items-center gap-2 rounded-full transition hover:bg-secondary"
                                >
                                    <Avatar className="h-9 w-9">
                                        {data.user.image && (
                                            <Avatar.Image
                                                src={data.user.image}
                                                alt={data.user.name || "User"}
                                            />
                                        )}

                                        <Avatar.Fallback>
                                            {data.user.name?.charAt(0) || "U"}
                                        </Avatar.Fallback>
                                    </Avatar>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Popover className="w-64 border border-border bg-card shadow-lg">
                                {/* User Information */}
                                <div className="border-b border-border px-4 py-3">
                                    <p className="truncate text-sm font-bold text-heading">
                                        {data.user.name}
                                    </p>

                                    <p className="truncate text-xs text-foreground">
                                        {data.user.email}
                                    </p>
                                </div>

                                {/* Dropdown Menu */}
                                <Dropdown.Menu
                                    onAction={(key) => {
                                        if (key === "create") {
                                            router.push("/add-events");
                                        }

                                        if (key === "manage") {
                                            router.push("/manage-events");
                                        }

                                        if (key === "joined") {
                                            router.push("/joined-events");
                                        }

                                        if (key === "logout") {
                                            handleLogout();
                                        }
                                    }}
                                >
                                    {/* Create Event */}
                                    <Dropdown.Item
                                        id="create"
                                        className="py-2 text-heading hover:bg-secondary"
                                    >
                                        <CirclePlus
                                            size={17}
                                            className="text-primary"
                                        />
                                        Create Event
                                    </Dropdown.Item>

                                    {/* Manage Events */}
                                    <Dropdown.Item
                                        id="manage"
                                        className="py-2 text-heading hover:bg-secondary"
                                    >
                                        <Settings
                                            size={17}
                                            className="text-accent"
                                        />
                                        Manage Events
                                    </Dropdown.Item>

                                    {/* Joined Events */}
                                    <Dropdown.Item
                                        id="joined"
                                        className="py-2 text-heading hover:bg-secondary"
                                    >
                                        <CircleCheck
                                            size={17}
                                            className="text-primary"
                                        />
                                        Joined Events
                                    </Dropdown.Item>

                                    {/* Logout */}
                                    <Dropdown.Item
                                        id="logout"
                                        className="mt-1 border-t border-border py-2 text-rose-500 hover:bg-rose-500/10"
                                    >
                                        <LogOut size={17} />
                                        Logout
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown.Popover>
                        </Dropdown>
                    ) : (
                        <Link
                            href="/signin"
                            className="flex h-9 items-center gap-1.5 rounded-xl bg-primary px-2.5 text-xs font-semibold text-white transition hover:opacity-90 dark:text-[#101B17] sm:px-4"
                        >
                            <LogIn size={15} />
                            Login
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default function Navbar() {
    return (
        <Suspense
            fallback={
                <header className="sticky top-0 z-50 h-16 border-b border-border bg-card/95">
                    <nav className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6">
                        <div
                            aria-hidden="true"
                            className="h-8 w-32 animate-pulse rounded-lg bg-secondary"
                        />
                    </nav>
                </header>
            }
        >
            <NavbarContent />
        </Suspense>
    );
}
