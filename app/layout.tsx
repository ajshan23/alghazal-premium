import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIConsultant from "@/components/AIConsultant";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const syne = Syne({
    subsets: ["latin"],
    variable: "--font-syne",
    display: "swap",
});

export const metadata: Metadata = {
    title: "ALGHAZAL ALABYAD | The Art of Building",
    description: "A vanguard construction firm merging environmental psychology, heritage restoration, and sustainable engineering.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`scroll-smooth ${inter.variable} ${syne.variable}`}>
            <body className="antialiased font-sans overflow-x-hidden selection:bg-gold-500 selection:text-black">
                <div className="noise-overlay"></div>
                <div className="min-h-screen bg-obsidian selection:bg-gold-500 selection:text-black flex flex-col">
                    <Navbar />
                    <main className="flex-grow">
                        {children}
                    </main>
                    <Footer />
                    <AIConsultant />
                </div>
            </body>
        </html>
    );
}
