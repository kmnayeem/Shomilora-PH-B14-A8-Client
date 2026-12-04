// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "react-hot-toast";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Shomilora | Community Events",
//   description:
//     "Discover, create, and join community service events with Shomilora. Together, we can make a difference.",
// };


// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col">
//         <main>{children}</main>
//         <Toaster/>
//         </body>
//     </html>
//   );
// }









import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/Theme";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Shomilora | Community Events",
    description:
        "Discover, create, and join community service events with Shomilora.",
};

export default function RootLayout({
    children,
}: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable}`}
        >
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
                    }}
                />
            </head>
            <body className="min-h-screen bg-background text-foreground transition-colors duration-300">

                <ThemeProvider>
                    <Navbar />

                    <main className="min-h-screen">
                        {children}
                    </main>

                    <Toaster
                        position="top-right"
                        toastOptions={{
                            style: {
                                background: "var(--card)",
                                color: "var(--heading)",
                                border: "1px solid var(--border)",
                            },
                        }}
                    />

                    <Footer />
                </ThemeProvider>

            </body>
        </html>
    );
}

