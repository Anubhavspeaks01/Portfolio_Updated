import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anubhavsingh.dev"),
  title: "Anubhav Singh | AI/ML Engineer & GenAI Developer",
  description:
    "Production portfolio of Anubhav Singh, an AI/ML Engineer and GenAI Developer specializing in Agentic AI, Multimodal RAG, scalable ML pipelines, and full-stack software development.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try { document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem("color-scheme") ?? "dark"; if(localStorage.getItem("color-scheme") === "light") { document.documentElement.classList.remove("dark"); document.documentElement.classList.add("light"); } } catch(e){}`,
          }}
        />
      </head>
      <body className="bg-[#080B14] text-[#F8FAFC] antialiased selection:bg-blue-600/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

