import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Self-Discipline Handbook",
    template: "%s | Self-Discipline Handbook",
  },
  description: "A concise, practical self-help book on discipline, focus, rules and the pillars of success.",
  metadataBase: new URL("https://agentic-0ed0f215.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <NavBar />
        <main className="flex-1 container-page py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
