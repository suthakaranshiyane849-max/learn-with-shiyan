import type { Metadata } from "next";
import "@/app/globals.css";
import { AppProvider } from "@/lib/store";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ToastContainer } from "@/components/ui/ToastContainer";

export const metadata: Metadata = {
  title: "Learn With Shiyan | Generative AI Academy & Roadmap",
  description: "Master Generative AI, Python, PyTorch, RAG systems, Autonomous AI Agents, and Model Context Protocol (MCP) with interactive roadmaps and hands-on projects.",
  keywords: ["Generative AI", "LangChain", "RAG", "MCP Protocol", "PyTorch", "Python", "AI Agent", "Learn With Shiyan"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#07050e] text-gray-100 antialiased selection:bg-purple-500 selection:text-white min-h-screen flex flex-col justify-between cyber-grid">
        <AppProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
