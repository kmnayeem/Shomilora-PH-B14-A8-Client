// "use client";

// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import toast from "react-hot-toast";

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
// import donationImg from "@/assets/donation.avif";
// import foodDonationImg from "@/assets/food_donation.jpg";
// import medicalCampImg from "@/assets/medical_camp.jpg";
// import cleanupImg from "@/assets/cleanup.jpg";
// import plantationImg from "@/assets/plantation.jpg";
// import winterReliefImg from "@/assets/winter_relief.jpg";
// import educationImg from "@/assets/education.webp";

// const API_URL =
//   process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// const presets = [
//   {
//     label: "Donation",
//     src: donationImg.src,
//   },
//   {
//     label: "Food Donation",
//     src: foodDonationImg.src,
//   },
//   {
//     label: "Medical",
//     src: medicalCampImg.src,
//   },
//   {
//     label: "Cleanup",
//     src: cleanupImg.src,
//   },
//   {
//     label: "Plantation",
//     src: plantationImg.src,
//   },
//   {
//     label: "Winter Relief",
//     src: winterReliefImg.src,
//   },
//   {
//     label: "Education",
//     src: educationImg.src,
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
//   const token = session?.session?.token || "";

//   const [eventDate, setEventDate] = useState("");
//   const [thumbnail, setThumbnail] = useState("");
//   const [eventType, setEventType] = useState("Donation");

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!isPending && !user) {
//       router.replace("/signin?error=auth_required");
//     }
//   }, [isPending, user, router]);

//   const getToday = () => {
//     const today = new Date();

//     const year = today.getFullYear();
//     const month = String(today.getMonth() + 1).padStart(2, "0");
//     const day = String(today.getDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
//   };

//   const today = getToday();

//   // CREATE EVENT
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     const form = e.currentTarget;

//     setError("");
//     setSuccess("");

//     if (!user?.email) {
//       setError("Please login first.");
//       return;
//     }

//     if (!eventDate || eventDate < getToday()) {
//       setError("Past date is not allowed!");
//       return;
//     }

//     const formData = new FormData(form);

//     const title = formData.get("title") as string;
//     const location = formData.get("location") as string;
//     const description = formData.get("description") as string;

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
//       const payload = {
//         title: title.trim(),
//         type: eventType,
//         date: eventDate,
//         location: location.trim(),
//         thumbnail: thumbnail.trim(),
//         description: description.trim(),
//         email: user.email,
//       };

//       // Send data to Backend
//       const res = await fetch(`${API_URL}/events`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();

//       if (!res.ok) {
//         throw new Error(
//           result.message || "Failed to create event."
//         );
//       }

//       setSuccess("Event created successfully!");
//       toast.success("Event created successfully!");

//       form.reset();

//       setEventDate("");
//       setThumbnail("");
//       setEventType("Donation");

//       setTimeout(() => {
//         router.push("/events");
//       }, 1500);

//     } catch (err) {
//       console.error("Event Creation Error:", err);

//       const msg =
//         err instanceof Error
//           ? err.message
//           : "Something went wrong.";
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (isPending || !user) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center bg-background">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background px-4 py-10 flex justify-center items-start transition-colors duration-300">

//       <div className="w-full max-w-[620px] rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-lg">

//         <div className="mb-6">

//           <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold text-primary">
//             <Sparkles className="h-3.5 w-3.5 text-accent" />
//             Social Service Drive
//           </span>

//           <h1 className="mt-2 text-2xl font-bold text-heading">
//             Create a Community Event
//           </h1>

//           <p className="mt-1 text-sm text-foreground">
//             Organize a local relief effort, environmental cleanup,
//             or community support drive.
//           </p>

//         </div>

//         <form onSubmit={handleSubmit} className="space-y-5">

//           <div>
//             <label className="mb-2 block text-xs font-semibold text-heading">
//               Event Title <span className="text-rose-500">*</span>
//             </label>

//             <input
//               type="text"
//               name="title"
//               placeholder="Enter event title"
//               required
//               className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
//             />
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//             <div>
//               <label className="mb-2 block text-xs font-semibold text-heading">
//                 Event Type <span className="text-rose-500">*</span>
//               </label>

//               <select
//                 value={eventType}
//                 onChange={(e) => setEventType(e.target.value)}
//                 className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
//               >
//                 {eventTypes.map((type) => (
//                   <option key={type} value={type}>
//                     {type}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="mb-2 block text-xs font-semibold text-heading">
//                 Event Date <span className="text-rose-500">*</span>
//               </label>

//               <input
//                 type="date"
//                 name="date"
//                 min={today}
//                 required
//                 value={eventDate}
//                 onChange={(e) => setEventDate(e.target.value)}
//                 className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
//               />

//               <p className="mt-1 text-[11px] text-foreground">
//                 Dates must be today or later.
//               </p>
//             </div>

//           </div>

//           <div>
//             <label className="mb-2 block text-xs font-semibold text-heading">
//               Location / Venue <span className="text-rose-500">*</span>
//             </label>

//             <div className="relative">
//               <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-foreground" />

//               <input
//                 type="text"
//                 name="location"
//                 placeholder="Enter event location"
//                 required
//                 className="w-full rounded-xl border border-border bg-elevated py-3 pl-10 pr-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
//               />
//             </div>
//           </div>

//           <div>
//             <label className="mb-2 block text-xs font-semibold text-heading">
//               Thumbnail Image URL <span className="text-rose-500">*</span>
//             </label>

//             <div className="relative">
//               <ImageIcon className="absolute left-3 top-3.5 h-4 w-4 text-foreground" />

//               <input
//                 type="url"
//                 name="thumbnail"
//                 value={thumbnail}
//                 onChange={(e) => setThumbnail(e.target.value)}
//                 placeholder="https://images.unsplash.com/..."
//                 required
//                 className="w-full rounded-xl border border-border bg-elevated py-3 pl-10 pr-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
//               />
//             </div>

//             <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
//               {presets.map((preset) => {
//                 const presetUrl =
//                   typeof window !== "undefined" && preset.src.startsWith("/")
//                     ? `${window.location.origin}${preset.src}`
//                     : preset.src;

//                 return (
//                   <button
//                     key={preset.label}
//                     type="button"
//                     onClick={() => setThumbnail(presetUrl)}
//                     className={`transition hover:text-primary ${
//                       thumbnail === presetUrl
//                         ? "font-semibold text-primary"
//                         : "text-foreground"
//                     }`}
//                   >
//                     {preset.label}
//                   </button>
//                 );
//               })}
//             </div>

//             {thumbnail && (
//               <img
//                 src={thumbnail}
//                 alt="Event thumbnail preview"
//                 className="mt-3 h-36 w-full rounded-xl border border-border object-cover"
//               />
//             )}
//           </div>

//           <div>
//             <label className="mb-2 block text-xs font-semibold text-heading">
//               Event Description <span className="text-rose-500">*</span>
//             </label>

//             <textarea
//               name="description"
//               rows={5}
//               placeholder="Write about your community event..."
//               required
//               className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
//             />
//           </div>

//           <div className="rounded-xl border border-border bg-elevated px-3 py-3">

//             <div className="flex items-center justify-between gap-2">

//               <label
//                 htmlFor="organizerEmail"
//                 className="flex items-center gap-2 text-xs text-foreground"
//               >
//                 <Mail className="h-4 w-4 text-primary" />
//                 Organizer Email:
//               </label>

//               <input
//                 id="organizerEmail"
//                 type="email"
//                 value={user?.email || ""}
//                 readOnly
//                 className="min-w-0 flex-1 bg-transparent text-right text-xs font-medium text-heading outline-none"
//               />

//             </div>

//           </div>

//           {error && (
//             <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400">
//               <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}

//           {success && (
//             <div className="flex items-start gap-2 rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm text-primary">
//               <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
//               <span>{success}</span>
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading || isPending}
//             className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60 dark:text-[#090909]"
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
import { getTokenFromClient } from "@/lib/getTokenFromClient";

import donationImg from "@/assets/donation.avif";
import foodDonationImg from "@/assets/food_donation.jpg";
import medicalCampImg from "@/assets/medical_camp.jpg";
import cleanupImg from "@/assets/cleanup.jpg";
import plantationImg from "@/assets/plantation.jpg";
import winterReliefImg from "@/assets/winter_relief.jpg";
import educationImg from "@/assets/education.webp";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// Quick Photo Presets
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

  const [eventDate, setEventDate] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [eventType, setEventType] = useState("Donation");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [imgError, setImgError] = useState(false);

  // Redirect if user is not logged in
  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/signin?error=auth_required");
    }
  }, [isPending, user, router]);

  // Get today's date
  const getToday = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getToday();

  // Select preset image
  const handlePresetSelect = (src: string) => {
    const presetUrl =
      src.startsWith("/")
        ? `${window.location.origin}${src}`
        : src;

    setThumbnail(presetUrl);
    setImgError(false);
  };

  // Create Event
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

      const token = await getTokenFromClient();

      if (!token) {
        throw new Error("Authentication required. Please sign in again.");
      }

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
      setImgError(false);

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

  // Loading Session
  if (isPending || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-start justify-center bg-background px-4 py-10 transition-colors duration-300">

      <div className="w-full max-w-[620px] rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">

        {/* Header */}
        <div className="mb-6">

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Social Service Drive
          </span>

          <h1 className="mt-2 text-2xl font-bold text-heading">
            Create a Community Event
          </h1>

          <p className="mt-1 text-sm text-foreground">
            Organize a local relief effort, environmental cleanup,
            or community support drive.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Event Title */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Event Title <span className="text-rose-500">*</span>
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter event title"
              required
              className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {/* Event Type & Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-xs font-semibold text-heading">
                Event Type <span className="text-rose-500">*</span>
              </label>

              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-heading">
                Event Date <span className="text-rose-500">*</span>
              </label>

              <input
                type="date"
                name="date"
                min={today}
                required
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              />

              <p className="mt-1 text-[11px] text-foreground">
                Dates must be today or later.
              </p>
            </div>

          </div>

          {/* Location */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Location / Venue <span className="text-rose-500">*</span>
            </label>

            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-foreground" />

              <input
                type="text"
                name="location"
                placeholder="Enter event location"
                required
                className="w-full rounded-xl border border-border bg-elevated py-3 pl-10 pr-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          {/* Thumbnail Image */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Thumbnail Image URL <span className="text-rose-500">*</span>
            </label>

            <div className="relative">
              <ImageIcon className="absolute left-3 top-3.5 h-4 w-4 text-foreground" />

              <input
                type="url"
                name="thumbnail"
                value={thumbnail}
                onChange={(e) => {
                  setThumbnail(e.target.value);
                  setImgError(false);
                }}
                placeholder="https://images.unsplash.com/..."
                required
                className="w-full rounded-xl border border-border bg-elevated py-3 pl-10 pr-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            {/* Quick Photo Presets */}
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">

              <span className="font-medium text-foreground">
                Quick Photo Presets:
              </span>

              {presets.map((preset, index) => {
                const presetUrl =
                  typeof window !== "undefined" && preset.src.startsWith("/")
                    ? `${window.location.origin}${preset.src}`
                    : preset.src;

                const isSelected = thumbnail === presetUrl;

                return (
                  <React.Fragment key={preset.label}>

                    <button
                      type="button"
                      onClick={() => handlePresetSelect(preset.src)}
                      aria-pressed={isSelected}
                      className={`transition-colors hover:text-primary ${
                        isSelected
                          ? "font-bold text-primary"
                          : "text-[#579d96]"
                      }`}
                    >
                      {preset.label}
                    </button>

                    {index !== presets.length - 1 && (
                      <span className="text-gray-300">|</span>
                    )}

                  </React.Fragment>
                );
              })}

            </div>

            {/* Image Preview */}
            {thumbnail && (
              <div className="mt-3">

                {!imgError ? (
                  <img
                    src={thumbnail}
                    alt="Event thumbnail preview"
                    onError={() => setImgError(true)}
                    className="h-36 w-full rounded-xl border border-border object-cover"
                  />
                ) : (
                  <div className="flex h-36 w-full items-center justify-center rounded-xl border border-border bg-secondary text-sm text-foreground">
                    Image preview unavailable
                  </div>
                )}

              </div>
            )}
          </div>

          {/* Event Description */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-heading">
              Event Description <span className="text-rose-500">*</span>
            </label>

            <textarea
              name="description"
              rows={5}
              placeholder="Write about your community event..."
              required
              className="w-full resize-y rounded-xl border border-border bg-elevated px-3 py-3 text-sm text-heading outline-none placeholder:text-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {/* Organizer Email */}
          <div className="rounded-xl border border-border bg-elevated px-3 py-3">

            <div className="flex items-center justify-between gap-2">

              <label
                htmlFor="organizerEmail"
                className="flex items-center gap-2 text-xs text-foreground"
              >
                <Mail className="h-4 w-4 text-primary" />
                Organizer Email:
              </label>

              <input
                id="organizerEmail"
                type="email"
                value={user?.email || ""}
                readOnly
                className="min-w-0 flex-1 bg-transparent text-right text-xs font-medium text-heading outline-none"
              />

            </div>

          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="flex items-start gap-2 rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm text-primary">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:text-[#090909]"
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

