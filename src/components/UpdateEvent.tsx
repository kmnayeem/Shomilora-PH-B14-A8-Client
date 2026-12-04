
// "use client";

// import React, { useState } from "react";
// import { IEvent, eventTypes } from "@/types/type";

// interface UpdateCardProps {
//     event: IEvent;
// }

// const UpdateEvent = ({ event }: UpdateCardProps) => {
//     const [title, setTitle] = useState(event.title);
//     const [type, setType] = useState(event.type);
//     const [date, setDate] = useState(event.date);
//     const [location, setLocation] = useState(event.location);
//     const [thumbnail, setThumbnail] = useState(event.thumbnail);
//     const [description, setDescription] = useState(event.description);
//     const [email, setEmail] = useState(event.email);
//     const [error, setError] = useState("");

//     // Today's date
//     const today = new Date().toLocaleDateString("en-CA");

//     // Update form
//     const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setError("");

//         if (date < new Date().toLocaleDateString("en-CA")) {
//             setError("Past date is not allowed!");
//             return;
//         }

//         const updatedEvent: IEvent = {
//             ...event,
//             title,
//             type,
//             date,
//             location,
//             thumbnail,
//             description,
//             email,
//         };

//         console.log("Updated Event:", updatedEvent);

//         alert("Event updated successfully!");
//     };

//     return (
//         <div className="min-h-screen bg-[#f5f7fa] px-4 py-10">

//             <div className="mx-auto w-full max-w-[620px] rounded-2xl bg-white p-6 shadow-lg sm:p-8">

//                 {/* Header */}
//                 <div className="mb-7">
//                     <span className="rounded-full bg-[#eaf7f4] px-3 py-1 text-xs font-semibold text-[#269b90]">
//                         ✿ Social Service Drive
//                     </span>

//                     <h1 className="mt-3 text-2xl font-bold text-gray-900">
//                         Update Community Event
//                     </h1>

//                     <p className="mt-1 text-sm text-gray-500">
//                         Update your event information and details.
//                     </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-5">

//                     {/* Title */}
//                     <div>
//                         <label className="mb-2 block text-xs font-semibold text-gray-800">
//                             Event Title *
//                         </label>

//                         <input
//                             type="text"
//                             value={title}
//                             onChange={(e) => setTitle(e.target.value)}
//                             placeholder="Enter event title"
//                             required
//                             className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                         />
//                     </div>

//                     {/* Type and Date */}
//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//                         <div>
//                             <label className="mb-2 block text-xs font-semibold text-gray-800">
//                                 Event Type *
//                             </label>

//                             <select
//                                 value={type}
//                                 onChange={(e) => setType(e.target.value)}
//                                 required
//                                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                             >
//                                 {eventTypes.map((item) => (
//                                     <option key={item.slug} value={item.slug}>
//                                         {item.name}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div>
//                             <label className="mb-2 block text-xs font-semibold text-gray-800">
//                                 Event Date *
//                             </label>

//                             <input
//                                 type="date"
//                                 value={date}
//                                 min={today}
//                                 onChange={(e) => setDate(e.target.value)}
//                                 required
//                                 className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                             />
//                         </div>

//                     </div>

//                     {/* Location */}
//                     <div>
//                         <label className="mb-2 block text-xs font-semibold text-gray-800">
//                             Location / Venue *
//                         </label>

//                         <input
//                             type="text"
//                             value={location}
//                             onChange={(e) => setLocation(e.target.value)}
//                             placeholder="Enter event location"
//                             required
//                             className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                         />
//                     </div>

//                     {/* Thumbnail */}
//                     <div>
//                         <label className="mb-2 block text-xs font-semibold text-gray-800">
//                             Thumbnail Image URL *
//                         </label>

//                         <input
//                             type="url"
//                             value={thumbnail}
//                             onChange={(e) => setThumbnail(e.target.value)}
//                             placeholder="Enter image URL"
//                             required
//                             className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                         />

//                         {thumbnail && (
//                             <img
//                                 src={thumbnail}
//                                 alt="Event preview"
//                                 className="mt-3 h-40 w-full rounded-xl object-cover"
//                             />
//                         )}
//                     </div>

//                     {/* Description */}
//                     <div>
//                         <label className="mb-2 block text-xs font-semibold text-gray-800">
//                             Event Description *
//                         </label>

//                         <textarea
//                             value={description}
//                             onChange={(e) => setDescription(e.target.value)}
//                             rows={5}
//                             placeholder="Write event description..."
//                             required
//                             className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                         />
//                     </div>

//                     {/* Email */}
//                     <div>
//                         <label className="mb-2 block text-xs font-semibold text-gray-800">
//                             Organizer Email *
//                         </label>

//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             placeholder="your@email.com"
//                             required
//                             className="w-full rounded-xl border border-gray-200 bg-[#f8f9fb] px-3 py-3 text-sm outline-none focus:border-[#269b90]"
//                         />
//                     </div>

//                     {/* Error */}
//                     {error && (
//                         <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
//                             {error}
//                         </p>
//                     )}

//                     {/* Buttons */}
//                     <div className="flex flex-col-reverse gap-3 sm:flex-row">

//                         <button
//                             type="button"
//                             onClick={() => window.history.back()}
//                             className="w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 sm:w-1/3"
//                         >
//                             Cancel
//                         </button>

//                         <button
//                             type="submit"
//                             className="w-full rounded-xl bg-[#269b90] py-3 text-sm font-semibold text-white transition hover:bg-[#20877e] sm:flex-1"
//                         >
//                             Update Event
//                         </button>

//                     </div>

//                 </form>
//             </div>
//         </div>
//     );
// };

// export default UpdateEvent;
