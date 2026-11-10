import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | Anubhav Singh Portfolio CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[#080B14]">{children}</div>;
}

