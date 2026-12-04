// "use client";

// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import {
//     Mail,
//     Lock,
//     Eye,
//     EyeOff,
//     ArrowRight,
// } from "lucide-react";

// import logo from "@/assets/Shomilora_Logo.png";
// import { signIn } from "@/lib/auth-client";

// export default function SignInPage() {
//     const router = useRouter();
//     const searchParams = useSearchParams();

//     const [showPassword, setShowPassword] = useState(false);

//     useEffect(() => {
//         if (searchParams.get("error") === "auth_required") {
//             toast.error("Please sign in to continue.", {
//                 id: "auth-required",
//                 duration: 1500,
//             });

//             router.replace("/signin");
//         }
//     }, [searchParams, router]);

//     const handleSubmit = async (
//         e: React.SyntheticEvent<HTMLFormElement>
//     ) => {
//         e.preventDefault();

//         const formData = new FormData(e.currentTarget);

//         const email = formData.get("email") as string;
//         const password = formData.get("password") as string;

//         const { error } = await signIn.email({
//             email,
//             password,
//             callbackURL: "/",
//         });

//         if (error) {
//             toast.error(error.message || "Sign in failed.");
//             return;
//         }

//         toast.success("Successfully signed in!");

//         router.push("/");
//         router.refresh();
//     };

//     const handleGoogleSignIn = async () => {
//         const { error } = await signIn.social({
//             provider: "google",
//             callbackURL: "/",
//         });

//         if (error) {
//             toast.error(error.message || "Google sign in failed.");
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 transition-colors duration-300">

//             {/* Main Card */}
//             <div className="w-full max-w-[448px] bg-card rounded-[24px] border border-border shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-7 py-8 sm:px-8 sm:py-8 transition-colors duration-300">

//                 {/* Header */}
//                 <div className="flex flex-col items-center text-center mb-9">

//                     <Link
//                         href="/"
//                         aria-label="Go to Shomilora homepage"
//                         className="mb-3 inline-flex items-center justify-center rounded-2xl transition hover:opacity-90"
//                     >
//                         <Image
//                             src={logo}
//                             alt="Shomilora Logo"
//                             width={60}
//                             height={60}
//                             priority
//                             className="h-14 w-14 rounded-2xl object-contain"
//                         />
//                     </Link>

//                     <h1 className="text-[28px] font-extrabold tracking-tight text-heading">
//                         Welcome Back
//                     </h1>

//                     <p className="text-sm text-foreground mt-2">
//                         Sign in to organize and join community drives
//                     </p>

//                 </div>

//                 {/* Sign In Form */}
//                 <form onSubmit={handleSubmit} className="space-y-4">

//                     {/* Email */}
//                     <div>
//                         <label className="block text-xs font-semibold text-heading mb-1.5">
//                             Email
//                         </label>

//                         <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

//                             <Mail size={17} className="text-foreground shrink-0" />

//                             <input
//                                 type="email"
//                                 name="email"
//                                 placeholder="name@example.com"
//                                 required
//                                 className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
//                             />

//                         </div>
//                     </div>

//                     {/* Password */}
//                     <div>

//                         <div className="flex items-center justify-between mb-1.5">

//                             <label className="text-xs font-semibold text-heading">
//                                 Password
//                             </label>

//                         </div>

//                         <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

//                             <Lock size={17} className="text-foreground shrink-0" />

//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 name="password"
//                                 placeholder="Enter your password"
//                                 required
//                                 className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
//                             />

//                             <button
//                                 type="button"
//                                 onClick={() => setShowPassword(!showPassword)}
//                                 className="text-foreground hover:text-heading transition"
//                                 aria-label={showPassword ? "Hide password" : "Show password"}
//                             >
//                                 {showPassword ? (
//                                     <EyeOff size={17} />
//                                 ) : (
//                                     <Eye size={17} />
//                                 )}
//                             </button>

//                         </div>
//                     </div>

//                     {/* Sign In Button */}
//                     <button
//                         type="submit"
//                         className="w-full h-[44px] mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary hover:opacity-90 text-white dark:text-[#090909] text-sm font-bold shadow-md transition duration-200"
//                     >
//                         Sign In
//                         <ArrowRight size={17} />
//                     </button>

//                 </form>

//                 {/* Divider */}
//                 <div className="flex items-center gap-3 my-7">

//                     <div className="flex-1 h-px bg-border" />

//                     <span className="text-xs font-medium text-foreground whitespace-nowrap">
//                         OR CONTINUE WITH
//                     </span>

//                     <div className="flex-1 h-px bg-border" />

//                 </div>

//                 {/* Google Sign In */}
//                 <button
//                     type="button"
//                     onClick={handleGoogleSignIn}
//                     className="w-full h-[44px] flex items-center justify-center gap-3 rounded-xl border border-border bg-elevated hover:bg-secondary text-heading text-sm font-semibold shadow-sm transition duration-200"
//                 >

//                     <svg
//                         viewBox="0 0 24 24"
//                         className="w-[17px] h-[17px]"
//                     >
//                         <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                         <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                         <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
//                         <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//                     </svg>

//                     Continue with Google

//                 </button>

//                 {/* Register Link */}
//                 <div className="text-center mt-6">

//                     <p className="text-xs text-foreground">
//                         Don&apos;t have an account?{" "}

//                         <Link
//                             href="/signup"
//                             className="font-bold text-primary hover:opacity-80 transition"
//                         >
//                             Register here
//                         </Link>
//                     </p>

//                 </div>

//             </div>

//         </div>
//     );
// }



"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

import logo from "@/assets/Shomilora_Logo.png";
import { signIn } from "@/lib/auth-client";

export default function SignInPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    useEffect(() => {
        if (searchParams.get("error") === "auth_required") {
            toast.error("Please sign in to continue.", {
                id: "auth-required",
                duration: 1500,
            });

            router.replace("/signin");
        }
    }, [searchParams, router]);

    // Email Sign In
    const handleSubmit = async (
        e: React.SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (isLoading) return;

        const formData = new FormData(e.currentTarget);

        const email = (formData.get("email") as string).trim();
        const password = formData.get("password") as string;

        try {
            setIsLoading(true);

            const { error } = await signIn.email({
                email,
                password,
                callbackURL: "/",
            });

            if (error) {
                toast.error(error.message || "Sign in failed.", {
                    id: "signin-error",
                });
                return;
            }

            toast.success("Successfully signed in!", {
                id: "signin-success",
            });

            router.push("/");
            router.refresh();
        } catch (error) {
            console.error("Email Sign In Error:", error);

            toast.error("Unable to sign in. Please try again.", {
                id: "signin-error",
            });
        } finally {
            setIsLoading(false);
        }
    };

    // Google Sign In
    const handleGoogleSignIn = async () => {
        if (isGoogleLoading) return;

        try {
            setIsGoogleLoading(true);

            const { error } = await signIn.social({
                provider: "google",
                callbackURL: "/",
                errorCallbackURL: "/signin",
            });

            if (error) {
                console.error("Google Sign In Error:", error);

                toast.error(
                    error.message || "Google sign in failed.",
                    { id: "google-signin-error" }
                );

                setIsGoogleLoading(false);
            }
        } catch (error) {
            console.error("Google Sign In Error:", error);

            toast.error(
                "Unable to sign in with Google. Please try again.",
                { id: "google-signin-error" }
            );

            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 transition-colors duration-300">

            {/* Main Card */}
            <div className="w-full max-w-[448px] bg-card rounded-[24px] border border-border shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-7 py-8 sm:px-8 sm:py-8 transition-colors duration-300">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-9">

                    <Link
                        href="/"
                        aria-label="Go to Shomilora homepage"
                        className="mb-3 inline-flex items-center justify-center rounded-2xl transition hover:opacity-90"
                    >
                        <Image
                            src={logo}
                            alt="Shomilora Logo"
                            width={60}
                            height={60}
                            priority
                            className="h-14 w-14 rounded-2xl object-contain"
                        />
                    </Link>

                    <h1 className="text-[28px] font-extrabold tracking-tight text-heading">
                        Welcome Back
                    </h1>

                    <p className="text-sm text-foreground mt-2">
                        Sign in to organize and join community drives
                    </p>

                </div>

                {/* Sign In Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-semibold text-heading mb-1.5">
                            Email
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

                            <Mail size={17} className="text-foreground shrink-0" />

                            <input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />

                        </div>
                    </div>

                    {/* Password */}
                    <div>

                        <div className="flex items-center justify-between mb-1.5">
                            <label className="text-xs font-semibold text-heading">
                                Password
                            </label>
                        </div>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

                            <Lock size={17} className="text-foreground shrink-0" />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-foreground hover:text-heading transition"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={17} />
                                ) : (
                                    <Eye size={17} />
                                )}
                            </button>

                        </div>
                    </div>

                    {/* Sign In Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-[44px] mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary hover:opacity-90 text-white dark:text-[#090909] text-sm font-bold shadow-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Signing in..." : "Sign In"}
                        {!isLoading && <ArrowRight size={17} />}
                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-7">

                    <div className="flex-1 h-px bg-border" />

                    <span className="text-xs font-medium text-foreground whitespace-nowrap">
                        OR CONTINUE WITH
                    </span>

                    <div className="flex-1 h-px bg-border" />

                </div>

                {/* Google Sign In */}
                <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isGoogleLoading}
                    className="w-full h-[44px] flex items-center justify-center gap-3 rounded-xl border border-border bg-elevated hover:bg-secondary text-heading text-sm font-semibold shadow-sm transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >

                    <svg
                        viewBox="0 0 24 24"
                        className="w-[17px] h-[17px]"
                    >
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>

                    {isGoogleLoading
                        ? "Connecting to Google..."
                        : "Continue with Google"}

                </button>

                {/* Register Link */}
                <div className="text-center mt-6">

                    <p className="text-xs text-foreground">
                        Don&apos;t have an account?{" "}

                        <Link
                            href="/signup"
                            className="font-bold text-primary hover:opacity-80 transition"
                        >
                            Register here
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}
