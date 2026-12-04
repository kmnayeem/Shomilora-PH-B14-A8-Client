
// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// import {
//   AlertCircle,
//   CheckCircle2,
//   Loader2,
//   Send,
//   Mail,
//   MapPin,
//   Image as ImageIcon,
//   Sparkles,
// } from "lucide-react";

// import { authClient } from "@/lib/auth-client";
// import { getTokenFromClient } from "@/lib/getTokenFromClient";

// const API_URL =
//   process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// const presets = [
//   {
//     label: "Winter Clothes",
//     url: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
//   },
//   {
//     label: "Blanket Relief",
//     url: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25",
//   },
//   {
//     label: "Cleanup",
//     url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b",
//   },
//   {
//     label: "Tree Plantation",
//     url: "https://images.unsplash.com/photo-1448375240586-882707db888b",
//   },
// ];

// const eventTypes = [
//   "Donation",
//   "Cleanup",
//   "Plantation",
//   "Winter Relief",
//   "Food Drive",
//   "Health Camp",
//   "Education",
// ];

// const AddEventPage = () => {
//   const router = useRouter();

//   const { data: session, isPending } = authClient.useSession();
//   const user = session?.user;

//   const [eventDate, setEventDate] = useState("");
//   const [thumbnail, setThumbnail] = useState("");
//   const [eventType, setEventType] = useState("Donation");

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   // Get local date
//   const getToday = () => {
//     const today = new Date();

//     const year = today.getFullYear();
//     const month = String(today.getMonth() + 1).padStart(2, "0");
//     const day = String(today.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
//   };

//   const today = getToday();

//   // Handle form submit
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     const form = e.currentTarget;

//     setError("");
//     setSuccess("");

//     // Login check
//     if (!user?.email) {
//       setError("You must be logged in to create an event.");
//       return;
//     }

//     // Date validation
//     if (!eventDate || eventDate < getToday()) {
//       setError("Past date is not allowed!");
//       return;
//     }

//     const formData = new FormData(form);

//     const title = formData.get("title") as string;
//     const location = formData.get("location") as string;
//     const description = formData.get("description") as string;

//     // Required field validation
//     if (
//       !title?.trim() ||
//       !location?.trim() ||
//       !description?.trim() ||
//       !thumbnail.trim()
//     ) {
//       setError("Please fill in all required fields.");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Event payload
//       const payload = {
//         title: title.trim(),
//         type: eventType,
//         date: eventDate,
//         location: location.trim(),
//         thumbnail: thumbnail.trim(),
//         description: description.trim(),
//         email: user.email,
//       };

//       // Get authentication token
//       const token = await getTokenFromClient();

//       // Send data to backend
//       const res = await fetch(`${API_URL}/events`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();

//       if (!res.ok) {
//         throw new Error(
//           result.message || "Failed to publish event."
//         );
//       }

//       console.log("Published Event:", result);

//       setSuccess("Event published successfully! 🎉 Redirecting...");

//       // Reset form
//       form.reset();

//       setEventDate("");
//       setThumbnail("");
//       setEventType("Donation");

//       // Redirect
//       setTimeout(() => {
//         router.push("/events");
//       }, 1500);

//     } catch (err) {
//       console.error("Event Creation Error:", err);

//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Login required
//   if (!isPending && !user) {
//     return (
//       <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center px-4">
//         <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

//           <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-indigo-50 text-indigo-600">
//             <AlertCircle className="h-6 w-6" />
//           </span>

//           <h2 className="mt-4 text-xl font-bold text-slate-900">
//             Login Required
//           </h2>

//           <p className="mt-2 text-sm text-slate-600">
//             Event create korte hole age login korte hobe.
//           </p>

//           <Link
//             href="/login"
//             className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#269b90] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e]"
//           >
//             Go to Login
//           </Link>

//         </div>
//       </div>
//     );
//   }

//   // Loading session
//   if (isPending) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-[#269b90]" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f5f7fa] px-4 py-10 flex justify-center items-start">

//       <div className="w-full max-w-[620px] rounded-2xl bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">

//         {/* Header */}
//         <div className="mb-6">

//           <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf7f4] px-3 py-1 text-[11px] font-semibold text-[#248f83]">
//             <Sparkles className="h-3.5 w-3.5" />
//             Social Service Drive
//           </span>

//           <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#171923]">
//             Create a Community Event
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Organize a local relief effort, environmental cleanup,
//             or community support drive.
//           </p>

//         </div>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* Event Title */}
//           <div>

//             <label className="mb-2 block text-xs font-semibold text-gray-800">
//               Event Title <span className="text-red-500">*</span>
//             </label>

//             <input
//               type="text"
//               name="title"
//               placeholder="Enter event title"
//               required
//               className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//             />

//           </div>

//           {/* Event Type & Date */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//             <div>

//               <label className="mb-2 block text-xs font-semibold text-gray-800">
//                 Event Type <span className="text-red-500">*</span>
//               </label>

//               <select
//                 value={eventType}
//                 onChange={(e) => setEventType(e.target.value)}
//                 required
//                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//               >
//                 {eventTypes.map((type) => (
//                   <option key={type} value={type}>
//                     {type}
//                   </option>
//                 ))}
//               </select>

//             </div>

//             <div>

//               <label className="mb-2 block text-xs font-semibold text-gray-800">
//                 Event Date <span className="text-red-500">*</span>
//               </label>

//               <input
//                 type="date"
//                 name="date"
//                 required
//                 min={today}
//                 value={eventDate}
//                 onChange={(e) => setEventDate(e.target.value)}
//                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//               />

//               <p className="mt-1.5 text-[11px] text-gray-400">
//                 Dates must be today or later.
//               </p>

//             </div>

//           </div>

//           {/* Location */}
//           <div>

//             <label className="mb-2 block text-xs font-semibold text-gray-800">
//               Location / Venue <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">

//               <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

//               <input
//                 type="text"
//                 name="location"
//                 placeholder="Enter event location"
//                 required
//                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm outline-none focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//               />

//             </div>

//           </div>

//           {/* Thumbnail URL */}
//           <div>

//             <label className="mb-2 block text-xs font-semibold text-gray-800">
//               Thumbnail Image URL <span className="text-red-500">*</span>
//             </label>

//             <div className="relative">

//               <ImageIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />

//               <input
//                 type="url"
//                 name="thumbnail"
//                 value={thumbnail}
//                 onChange={(e) => setThumbnail(e.target.value)}
//                 placeholder="https://images.unsplash.com/photo-..."
//                 required
//                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm outline-none focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//               />

//             </div>

//             {/* Quick Presets */}
//             <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">

//               <span className="text-gray-400">
//                 Quick photo presets:
//               </span>

//               {presets.map((preset, index) => (
//                 <React.Fragment key={preset.label}>

//                   <button
//                     type="button"
//                     onClick={() => setThumbnail(preset.url)}
//                     className={`transition hover:text-[#269b90] ${
//                       thumbnail === preset.url
//                         ? "font-semibold text-[#269b90]"
//                         : "text-[#579d96]"
//                     }`}
//                   >
//                     {preset.label}
//                   </button>

//                   {index !== presets.length - 1 && (
//                     <span className="text-gray-300">•</span>
//                   )}

//                 </React.Fragment>
//               ))}

//             </div>

//             {/* Image Preview */}
//             {thumbnail && (
//               <div className="mt-3">

//                 <img
//                   src={thumbnail}
//                   alt="Event thumbnail preview"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                   }}
//                   className="h-36 w-full rounded-xl border border-gray-200 object-cover"
//                 />

//               </div>
//             )}

//           </div>

//           {/* Description */}
//           <div>

//             <label className="mb-2 block text-xs font-semibold text-gray-800">
//               Event Description <span className="text-red-500">*</span>
//             </label>

//             <textarea
//               name="description"
//               rows={5}
//               placeholder="Write about your community event..."
//               required
//               className="w-full resize-y rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none transition focus:border-[#269b90] focus:ring-2 focus:ring-[#269b90]/10"
//             />

//           </div>

//           {/* Organizer Email */}
//           <div className="rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3">

//             <div className="flex flex-wrap items-center justify-between gap-2">

//               <label
//                 htmlFor="organizerEmail"
//                 className="flex items-center gap-2 text-xs text-gray-500"
//               >
//                 <Mail className="h-4 w-4" />
//                 Organizer Email attached:
//               </label>

//               <input
//                 id="organizerEmail"
//                 type="email"
//                 value={user?.email || ""}
//                 readOnly
//                 disabled
//                 className="min-w-0 flex-1 bg-transparent text-right text-xs font-medium text-gray-700 outline-none"
//               />

//             </div>

//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">

//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

//               <span>{error}</span>

//             </div>
//           )}

//           {/* Success Message */}
//           {success && (
//             <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">

//               <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />

//               <span>{success}</span>

//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading || isPending}
//             className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#269b90] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20877e] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
//           >

//             {loading ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 Publishing...
//               </>
//             ) : (
//               <>
//                 <Send className="h-4 w-4" />
//                 Publish Event
//               </>
//             )}

//           </button>

//         </form>

//       </div>

//     </div>
//   );
// };

// export default AddEventPage;






"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  Mail,
  MapPin,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import donationImg from "@/assets/donation.avif";
import foodDonationImg from "@/assets/food_donation.jpg";
import medicalCampImg from "@/assets/medical_camp.jpg";
import cleanupImg from "@/assets/cleanup.jpg";
import plantationImg from "@/assets/plantation.jpg";
import winterReliefImg from "@/assets/winter_relief.jpg";
import educationImg from "@/assets/education.webp";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

const presets = [
  {
    label: "Donation",
    src: donationImg.src,
  },
  {
    label: "Food Donation",
    src: foodDonationImg.src,
  },
  {
    label: "Medical",
    src: medicalCampImg.src,
  },
  {
    label: "Cleanup",
    src: cleanupImg.src,
  },
  {
    label: "Plantation",
    src: plantationImg.src,
  },
  {
    label: "Winter Relief",
    src: winterReliefImg.src,
  },
  {
    label: "Education",
    src: educationImg.src,
  },
];

const eventTypes = [
  "Donation",
  "Cleanup",
  "Plantation",
  "Winter Relief",
  "Food Drive",
  "Health Camp",
  "Education",
];

const AddEventPage = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const token = session?.session?.token || "";

  const [eventDate, setEventDate] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [eventType, setEventType] = useState("Donation");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/signin?error=auth_required");
    }
  }, [isPending, user, router]);

  const getToday = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getToday();

  // CREATE EVENT
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = e.currentTarget;

    setError("");
    setSuccess("");

    if (!user?.email) {
      setError("Please login first.");
      return;
    }

    if (!eventDate || eventDate < getToday()) {
      setError("Past date is not allowed!");
      return;
    }

    const formData = new FormData(form);

    const title = formData.get("title") as string;
    const location = formData.get("location") as string;
    const description = formData.get("description") as string;

    if (
      !title?.trim() ||
      !location?.trim() ||
      !description?.trim() ||
      !thumbnail.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        title: title.trim(),
        type: eventType,
        date: eventDate,
        location: location.trim(),
        thumbnail: thumbnail.trim(),
        description: description.trim(),
        email: user.email,
      };

      // Send data to Backend
      const res = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message || "Failed to create event."
        );
      }

      setSuccess("Event created successfully!");
      toast.success("Event created successfully!");

      form.reset();

      setEventDate("");
      setThumbnail("");
      setEventType("Donation");

      setTimeout(() => {
        router.push("/events");
      }, 1500);

    } catch (err) {
      console.error("Event Creation Error:", err);

      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (isPending || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f5f7fa] dark:bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-[#269b90]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa] px-4 py-10 flex justify-center items-start transition-colors duration-300 dark:bg-slate-950">

      <div className="w-full max-w-[620px] rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-lg dark:border-slate-800 dark:bg-slate-900">

        <div className="mb-6">

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf7f4] px-3 py-1 text-[11px] font-semibold text-[#248f83] dark:bg-teal-900/30 dark:text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            Social Service Drive
          </span>

          <h1 className="mt-2 text-2xl font-bold text-[#171923] dark:text-white">
            Create a Community Event
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
            Organize a local relief effort, environmental cleanup,
            or community support drive.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
              Event Title <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter event title"
              required
              className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
                Event Type <span className="text-red-500">*</span>
              </label>

              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
                Event Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                name="date"
                min={today}
                required
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />

              <p className="mt-1 text-[11px] text-gray-400 dark:text-slate-500">
                Dates must be today or later.
              </p>
            </div>

          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
              Location / Venue <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

              <input
                type="text"
                name="location"
                placeholder="Enter event location"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
              Thumbnail Image URL <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <ImageIcon className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

              <input
                type="url"
                name="thumbnail"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                required
                className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] py-3 pl-10 pr-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>

            <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
              {presets.map((preset) => {
                const presetUrl =
                  typeof window !== "undefined" && preset.src.startsWith("/")
                    ? `${window.location.origin}${preset.src}`
                    : preset.src;

                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setThumbnail(presetUrl)}
                    className={`transition hover:text-[#269b90] dark:hover:text-teal-300 ${
                      thumbnail === presetUrl
                        ? "font-semibold text-[#269b90] dark:text-teal-300"
                        : "text-[#579d96] dark:text-teal-400"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {thumbnail && (
              <img
                src={thumbnail}
                alt="Event thumbnail preview"
                className="mt-3 h-36 w-full rounded-xl border border-gray-200 object-cover dark:border-slate-700"
              />
            )}
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-800 dark:text-slate-200">
              Event Description <span className="text-red-500">*</span>
            </label>

            <textarea
              name="description"
              rows={5}
              placeholder="Write about your community event..."
              required
              className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm text-gray-900 outline-none focus:border-[#269b90] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
            />
          </div>

          <div className="rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 dark:border-slate-700 dark:bg-slate-800">

            <div className="flex items-center justify-between gap-2">

              <label
                htmlFor="organizerEmail"
                className="flex items-center gap-2 text-xs text-gray-500 dark:text-slate-400"
              >
                <Mail className="h-4 w-4" />
                Organizer Email:
              </label>

              <input
                id="organizerEmail"
                type="email"
                value={user?.email || ""}
                readOnly
                className="min-w-0 flex-1 bg-transparent text-right text-xs font-medium text-gray-700 outline-none dark:text-slate-200"
              />

            </div>

          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#269b90] py-3 text-sm font-semibold text-white transition hover:bg-[#20877e] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Publish Event
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddEventPage;
