// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";

// import {
//     User,
//     Mail,
//     Image as ImageIcon,
//     Lock,
//     Eye,
//     EyeOff,
//     X,
//     Check,
//     ArrowRight,
// } from "lucide-react";

// import logo from "@/assets/Shomilora_Logo.png";
// import { signIn, signUp } from "@/lib/auth-client";

// export default function SignUpPage() {
//     const router = useRouter();

//     const [showPassword, setShowPassword] = useState(false);
//     const [isLoading, setIsLoading] = useState(false);
//     const [password, setPassword] = useState("");

//     // Password validation
//     const hasUppercase = /[A-Z]/.test(password);
//     const hasLowercase = /[a-z]/.test(password);
//     const hasMinLength = password.length >= 8;

//     // Signup handler
//     const handleSubmit = async (
//         e: React.SyntheticEvent<HTMLFormElement>
//     ) => {
//         e.preventDefault();

//         const formData = new FormData(e.currentTarget);

//         const name = formData.get("name") as string;
//         const email = formData.get("email") as string;
//         const image = formData.get("image") as string;

//         if (!hasUppercase || !hasLowercase || !hasMinLength) {
//             toast.error("Please enter a valid password.");
//             return;
//         }

//         try {
//             setIsLoading(true);

//             const { data, error } = await signUp.email({
//                 email,
//                 password,
//                 name,
//                 image: image.trim() || undefined,
//                 callbackURL: "/dashboard",
//             });

//             if (error) {
//                 toast.error(error.message || "Account creation failed.");
//                 return;
//             }

//             if (data?.user) {
//                 toast.success("Account created successfully!");
//                 router.push("/signin");
//             }

//         } catch (error) {
//             console.error("Signup Error:", error);
//             toast.error("Something went wrong!");

//         } finally {
//             setIsLoading(false);
//         }
//     };

//     // Google Signup Handler
//     const handleGoogleSignIn = async () => {
//         try {
//             await signIn.social({
//                 provider: "google",
//                 callbackURL: "/",
//             });
//         } catch (error) {
//             console.error("Google Login Error:", error);
//             toast.error("Failed to sign up with Google!");
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 transition-colors duration-300">

//             {/* Main Card */}
//             <div className="w-full max-w-[448px] bg-card rounded-[24px] border border-border shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-7 py-8 sm:px-8 transition-colors duration-300">

//                 {/* Header */}
//                 <div className="flex flex-col items-center text-center mb-7">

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
//                         Create Account
//                     </h1>

//                     <p className="text-sm text-foreground mt-2">
//                         Join the community and start driving social change
//                     </p>

//                 </div>

//                 {/* Signup Form */}
//                 <form onSubmit={handleSubmit} className="space-y-5">

//                     {/* Full Name */}
//                     <div>
//                         <label className="block text-xs font-semibold text-heading mb-1.5">
//                             Full Name
//                         </label>

//                         <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

//                             <User size={17} className="text-foreground shrink-0" />

//                             <input
//                                 type="text"
//                                 name="name"
//                                 placeholder="Your Name"
//                                 required
//                                 className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
//                             />

//                         </div>
//                     </div>

//                     {/* Email */}
//                     <div>
//                         <label className="block text-xs font-semibold text-heading mb-1.5">
//                             Email Address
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

//                     {/* Profile Photo URL */}
//                     <div>
//                         <label className="block text-xs font-semibold text-heading mb-1.5">
//                             Profile Photo URL
//                         </label>

//                         <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

//                             <ImageIcon size={17} className="text-foreground shrink-0" />

//                             <input
//                                 type="url"
//                                 name="image"
//                                 placeholder="https://images.unsplash.com/..."
//                                 className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
//                             />

//                         </div>

//                         <p className="text-[11px] text-foreground mt-1.5">
//                             Optional: Leave empty for default avatar
//                         </p>
//                     </div>

//                     {/* Password */}
//                     <div>
//                         <label className="block text-xs font-semibold text-heading mb-1.5">
//                             Password
//                         </label>

//                         <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">

//                             <Lock size={17} className="text-foreground shrink-0" />

//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 name="password"
//                                 placeholder="Enter your password"
//                                 value={password}
//                                 onChange={(e) => setPassword(e.target.value)}
//                                 required
//                                 minLength={8}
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

//                         {/* Password Requirements */}
//                         <div className="space-y-1.5 mt-3">

//                             <p className={`flex items-center gap-2 text-[11px] ${hasUppercase ? "text-primary font-medium" : "text-foreground"}`}>
//                                 {hasUppercase ? <Check size={13} /> : <X size={13} />}
//                                 At least one uppercase letter (A-Z)
//                             </p>

//                             <p className={`flex items-center gap-2 text-[11px] ${hasLowercase ? "text-primary font-medium" : "text-foreground"}`}>
//                                 {hasLowercase ? <Check size={13} /> : <X size={13} />}
//                                 At least one lowercase letter (a-z)
//                             </p>

//                             <p className={`flex items-center gap-2 text-[11px] ${hasMinLength ? "text-primary font-medium" : "text-foreground"}`}>
//                                 {hasMinLength ? <Check size={13} /> : <X size={13} />}
//                                 Minimum 8 characters length
//                             </p>

//                         </div>
//                     </div>

//                     {/* Register Button */}
//                     <button
//                         type="submit"
//                         disabled={isLoading}
//                         className="w-full h-[44px] flex items-center justify-center gap-2 rounded-xl bg-primary hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-[#090909] text-sm font-bold shadow-md transition duration-200"
//                     >
//                         {isLoading ? "Please wait..." : "Register"}

//                         {!isLoading && <ArrowRight size={17} />}
//                     </button>

//                 </form>

//                 {/* OR Separator */}
//                 <div className="w-full flex items-center gap-3 my-5">

//                     <div className="flex-1 h-px bg-border" />

//                     <span className="text-xs font-medium text-foreground">
//                         OR
//                     </span>

//                     <div className="flex-1 h-px bg-border" />

//                 </div>

//                 {/* Google Signup Button */}
//                 <button
//                     type="button"
//                     onClick={handleGoogleSignIn}
//                     className="w-full h-[44px] flex items-center justify-center gap-2 rounded-xl border border-border bg-elevated hover:bg-secondary text-heading font-semibold text-sm shadow-sm transition duration-200"
//                 >

//                     <svg
//                         className="w-4 h-4 shrink-0"
//                         viewBox="0 0 24 24"
//                     >
//                         <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                         <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                         <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
//                         <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//                     </svg>

//                     Continue with Google

//                 </button>

//                 {/* Login Link */}
//                 <div className="text-center mt-6">

//                     <p className="text-xs text-foreground">
//                         Already have an account?{" "}

//                         <Link
//                             href="/signin"
//                             className="font-bold text-primary hover:opacity-80 transition"
//                         >
//                             Login here
//                         </Link>
//                     </p>

//                 </div>

//             </div>

//         </div>
//     );
// }







"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
    User,
    Mail,
    Image as ImageIcon,
    Lock,
    Eye,
    EyeOff,
    X,
    Check,
    ArrowRight,
} from "lucide-react";

import logo from "@/assets/Shomilora_Logo.png";
import { signIn, signUp } from "@/lib/auth-client";

export default function SignUpPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [password, setPassword] = useState("");

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasMinLength = password.length >= 8;

    // Email Signup Handler
    const handleSubmit = async (
        e: React.SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (isLoading) return;

        const formData = new FormData(e.currentTarget);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const image = String(formData.get("image") || "").trim();

        if (!hasUppercase || !hasLowercase || !hasMinLength) {
            toast.error(
                "Password must contain uppercase, lowercase, and at least 8 characters."
            );
            return;
        }

        try {
            setIsLoading(true);

            const { data, error } = await signUp.email({
                name,
                email,
                password,
                image: image || undefined,
                callbackURL: "/dashboard",
            });

            if (error) {
                toast.error(
                    error.message || "Account creation failed."
                );
                return;
            }

            if (data?.user) {
                toast.success("Account created successfully!");
                router.push("/signin");
                router.refresh();
            } else {
                toast.success(
                    "Registration submitted. Please check your email if verification is required."
                );
            }
        } catch (error) {
            console.error("Signup Error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Google Signup Handler
    const handleGoogleSignIn = async () => {
        if (isGoogleLoading) return;

        try {
            setIsGoogleLoading(true);

            const { error } = await signIn.social({
                provider: "google",
                callbackURL: "/",
                errorCallbackURL: "/signup",
            });

            if (error) {
                console.error("Google Signup Error:", error);
                toast.error(
                    error.message || "Failed to sign up with Google."
                );
                setIsGoogleLoading(false);
            }
        } catch (error) {
            console.error("Google Signup Error:", error);
            toast.error(
                "Unable to sign up with Google. Please try again."
            );
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8 transition-colors duration-300">

            {/* Main Card */}
            <div className="w-full max-w-[448px] bg-card rounded-[24px] border border-border shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-7 py-8 sm:px-8 transition-colors duration-300">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-7">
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
                        Create Account
                    </h1>

                    <p className="text-sm text-foreground mt-2">
                        Join the community and start driving social change
                    </p>
                </div>

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Full Name */}
                    <div>
                        <label className="block text-xs font-semibold text-heading mb-1.5">
                            Full Name
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">
                            <User size={17} className="text-foreground shrink-0" />

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                autoComplete="name"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-semibold text-heading mb-1.5">
                            Email Address
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">
                            <Mail size={17} className="text-foreground shrink-0" />

                            <input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                autoComplete="email"
                                required
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />
                        </div>
                    </div>

                    {/* Profile Photo URL */}
                    <div>
                        <label className="block text-xs font-semibold text-heading mb-1.5">
                            Profile Photo URL
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">
                            <ImageIcon size={17} className="text-foreground shrink-0" />

                            <input
                                type="url"
                                name="image"
                                placeholder="https://images.unsplash.com/..."
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />
                        </div>

                        <p className="text-[11px] text-foreground mt-1.5">
                            Optional: Leave empty for default avatar
                        </p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-semibold text-heading mb-1.5">
                            Password
                        </label>

                        <div className="flex items-center h-[43px] px-3.5 border border-border rounded-xl bg-elevated shadow-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition">
                            <Lock size={17} className="text-foreground shrink-0" />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={8}
                                className="w-full h-full pl-3 bg-transparent outline-none text-sm text-heading placeholder:text-foreground/60"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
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

                        {/* Password Requirements */}
                        <div className="space-y-1.5 mt-3">
                            <p className={`flex items-center gap-2 text-[11px] ${hasUppercase ? "text-primary font-medium" : "text-foreground"}`}>
                                {hasUppercase ? <Check size={13} /> : <X size={13} />}
                                At least one uppercase letter (A-Z)
                            </p>

                            <p className={`flex items-center gap-2 text-[11px] ${hasLowercase ? "text-primary font-medium" : "text-foreground"}`}>
                                {hasLowercase ? <Check size={13} /> : <X size={13} />}
                                At least one lowercase letter (a-z)
                            </p>

                            <p className={`flex items-center gap-2 text-[11px] ${hasMinLength ? "text-primary font-medium" : "text-foreground"}`}>
                                {hasMinLength ? <Check size={13} /> : <X size={13} />}
                                Minimum 8 characters length
                            </p>
                        </div>
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={isLoading || isGoogleLoading}
                        className="w-full h-[44px] flex items-center justify-center gap-2 rounded-xl bg-primary hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-[#090909] text-sm font-bold shadow-md transition duration-200"
                    >
                        {isLoading ? "Please wait..." : "Register"}
                        {!isLoading && <ArrowRight size={17} />}
                    </button>
                </form>

                {/* OR Separator */}
                <div className="w-full flex items-center gap-3 my-5">
                    <div className="flex-1 h-px bg-border" />

                    <span className="text-xs font-medium text-foreground">
                        OR
                    </span>

                    <div className="flex-1 h-px bg-border" />
                </div>

                {/* Google Signup Button */}
                <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isGoogleLoading || isLoading}
                    className="w-full h-[44px] flex items-center justify-center gap-2 rounded-xl border border-border bg-elevated hover:bg-secondary disabled:opacity-60 disabled:cursor-not-allowed text-heading font-semibold text-sm shadow-sm transition duration-200"
                >
                    <svg
                        className="w-4 h-4 shrink-0"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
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

                {/* Login Link */}
                <div className="text-center mt-6">
                    <p className="text-xs text-foreground">
                        Already have an account?{" "}

                        <Link
                            href="/signin"
                            className="font-bold text-primary hover:opacity-80 transition"
                        >
                            Login here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

