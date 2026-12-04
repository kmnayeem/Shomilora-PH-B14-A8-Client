
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
    HeartHandshake,
    User,
    Mail,
    Image,
    Lock,
    Eye,
    EyeOff,
    X,
    Check,
    ArrowRight,
} from "lucide-react";

import { signUp } from "@/lib/auth-client";

export default function SignUpPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [password, setPassword] = useState("");

    // Password validation
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasMinLength = password.length >= 8;

    // Signup handler
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const image = formData.get("image") as string;

        if (!hasUppercase || !hasLowercase || !hasMinLength) {
            toast.error("Please enter a valid password.");
            return;
        }

        try {
            setIsLoading(true);

            const { data, error } = await signUp.email({
                name,
                email,
                password,
                ...(image.trim() ? { image: image.trim() } : {}),
            });

            if (error) {
                toast.error(error.message || "Account creation failed.");
                return;
            }

            if (data?.user) {
                toast.success("Account created successfully!");
                router.push("/signin");
            }

        } catch (error) {
            console.error("Signup Error:", error);
            toast.error("Something went wrong!");

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f5f7f9] px-4 py-8">

            {/* Main Card */}
            <div className="w-full max-w-[448px] bg-white rounded-[24px] border border-[#e8eaed] shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-7 py-8 sm:px-8">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-7">

                    {/* Logo */}
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#0da88d] text-white shadow-md mb-3">
                        <HeartHandshake size={25} strokeWidth={2.2} />
                    </div>

                    <h1 className="text-[28px] font-extrabold tracking-tight text-[#172033]">
                        Create Account
                    </h1>

                    <p className="text-sm text-[#858891] mt-2">
                        Join the community and start driving social change
                    </p>

                </div>

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Full Name */}
                    <div>
                        <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                            Full Name
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-[#dfe3e8] rounded-xl bg-[#f8fafc] shadow-sm focus-within:border-[#0da88d] focus-within:ring-2 focus-within:ring-[#0da88d]/10 transition">

                            <User size={17} className="text-[#77808b] shrink-0" />

                            <input
                                type="text"
                                name="name"
                                placeholder="Tanvir Ahmed"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-[#252525] placeholder:text-[#999]"
                            />

                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                            Email Address
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-[#dfe3e8] rounded-xl bg-[#f8fafc] shadow-sm focus-within:border-[#0da88d] focus-within:ring-2 focus-within:ring-[#0da88d]/10 transition">

                            <Mail size={17} className="text-[#77808b] shrink-0" />

                            <input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-[#252525] placeholder:text-[#999]"
                            />

                        </div>
                    </div>

                    {/* Profile Photo URL */}
                    <div>
                        <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                            Profile Photo URL
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-[#dfe3e8] rounded-xl bg-[#f8fafc] shadow-sm focus-within:border-[#0da88d] focus-within:ring-2 focus-within:ring-[#0da88d]/10 transition">

                            <Image size={17} className="text-[#77808b] shrink-0" />

                            <input
                                type="url"
                                name="image"
                                placeholder="https://images.unsplash.com/..."
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-[#252525] placeholder:text-[#999]"
                            />

                        </div>

                        <p className="text-[11px] text-[#858891] mt-1.5">
                            Optional: Leave empty for default avatar
                        </p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-semibold text-[#252525] mb-1.5">
                            Password
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-[#dfe3e8] rounded-xl bg-[#f8fafc] shadow-sm focus-within:border-[#0da88d] focus-within:ring-2 focus-within:ring-[#0da88d]/10 transition">

                            <Lock size={17} className="text-[#77808b] shrink-0" />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={8}
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-[#252525] placeholder:text-[#999]"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-[#77808b] hover:text-[#333] transition"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={17} />
                                ) : (
                                    <Eye size={17} />
                                )}
                            </button>

                        </div>

                        {/* Password Requirements */}
                        <div className="space-y-1.5 mt-3">

                            <p className={`flex items-center gap-2 text-[11px] ${hasUppercase ? "text-[#0d998b]" : "text-[#858891]"}`}>
                                {hasUppercase ? (
                                    <Check size={13} />
                                ) : (
                                    <X size={13} />
                                )}
                                At least one uppercase letter (A-Z)
                            </p>

                            <p className={`flex items-center gap-2 text-[11px] ${hasLowercase ? "text-[#0d998b]" : "text-[#858891]"}`}>
                                {hasLowercase ? (
                                    <Check size={13} />
                                ) : (
                                    <X size={13} />
                                )}
                                At least one lowercase letter (a-z)
                            </p>

                            <p className={`flex items-center gap-2 text-[11px] ${hasMinLength ? "text-[#0d998b]" : "text-[#858891]"}`}>
                                {hasMinLength ? (
                                    <Check size={13} />
                                ) : (
                                    <X size={13} />
                                )}
                                Minimum 8 characters length
                            </p>

                        </div>
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-[44px] flex items-center justify-center gap-2 rounded-xl bg-[#0d998b] hover:bg-[#087f75] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold shadow-md transition duration-200"
                    >
                        {isLoading ? "Please wait..." : "Register"}

                        {!isLoading && <ArrowRight size={17} />}
                    </button>

                </form>

                {/* Login Link */}
                <div className="text-center mt-6">

                    <p className="text-xs text-[#777b85]">
                        Already have an account?{" "}

                        <Link
                            href="/signin"
                            className="font-bold text-[#399786] hover:text-[#087f70] transition"
                        >
                            Login here
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}
