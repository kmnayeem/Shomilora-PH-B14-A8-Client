
"use client";

import { useEffect, useState } from "react";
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
import toast from "react-hot-toast";

import logo from "@/assets/Shomilora_Logo.png";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();

    const { data, isPending } = useSession();

    const [dark, setDark] = useState(false);

    // Load Theme
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const isDark = savedTheme === "dark";

        setDark(isDark);

        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    // Toggle Theme
    const toggleTheme = () => {
        const newDark = !dark;

        setDark(newDark);

        document.documentElement.classList.toggle(
            "dark",
            newDark
        );

        localStorage.setItem(
            "theme",
            newDark ? "dark" : "light"
        );
    };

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
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur dark:border-gray-800 dark:bg-gray-900/95">

            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">

                    <Image
                        src={logo}
                        alt="Shomilora"
                        width={42}
                        height={42}
                        priority
                        className="rounded-xl object-cover"
                    />

                    <div>
                        <h1 className="text-lg font-extrabold text-[#159b7d]">
                            Shomilora
                        </h1>
                    </div>

                </Link>

                {/* Upcoming Events */}
                <Link
                    href="/upcoming-events"
                    className={`flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                        pathname === "/upcoming-events"
                            ? "text-[#159b7d]"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#159b7d] dark:text-gray-300 dark:hover:bg-gray-800"
                    }`}
                >
                    <CalendarDays size={17} />
                    Upcoming Events
                </Link>

                {/* Right Side */}
                <div className="flex items-center gap-2">

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#159b7d] transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-yellow-400"
                    >
                        {dark ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )}
                    </button>

                    {/* Authentication */}
                    {isPending ? (

                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-[#159b7d]" />

                    ) : data?.user ? (

                        <Dropdown>

                            {/* Profile Avatar */}
                            <Dropdown.Trigger>
                                <button
                                    aria-label="Open profile menu"
                                    className="flex h-9 items-center gap-2 rounded-full transition hover:bg-gray-100 dark:hover:bg-gray-800"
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

                            <Dropdown.Popover className="w-64">

                                {/* User Information */}
                                <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">

                                    <p className="truncate text-sm font-bold text-gray-800 dark:text-white">
                                        {data.user.name}
                                    </p>

                                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                                        {data.user.email}
                                    </p>

                                </div>

                                {/* Dropdown Menu */}
                                <Dropdown.Menu
                                    onAction={(key) => {

                                        if (key === "create") {
                                            router.push("/create-event");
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
                                        className="py-2"
                                    >
                                        <CirclePlus
                                            size={17}
                                            className="text-emerald-500"
                                        />
                                        Create Event
                                    </Dropdown.Item>

                                    {/* Manage Events */}
                                    <Dropdown.Item
                                        id="manage"
                                        className="py-2"
                                    >
                                        <Settings
                                            size={17}
                                            className="text-violet-500"
                                        />
                                        Manage Events
                                    </Dropdown.Item>

                                    {/* Joined Events */}
                                    <Dropdown.Item
                                        id="joined"
                                        className="py-2"
                                    >
                                        <CircleCheck
                                            size={17}
                                            className="text-emerald-500"
                                        />
                                        Joined Events
                                    </Dropdown.Item>

                                    {/* Logout */}
                                    <Dropdown.Item
                                        id="logout"
                                        className="mt-1 border-t border-gray-100 py-2 text-red-500 dark:border-gray-700"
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
                            className="flex h-9 items-center gap-1.5 rounded-xl bg-[#159b87] px-3 text-xs font-semibold text-white transition hover:bg-[#10816f] sm:px-4"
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
