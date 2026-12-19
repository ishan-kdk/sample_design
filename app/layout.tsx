import React from "react";
import "./styles/globals.css";

export const metadata = {
  title: "Next.js Structured Application",
  description: "Web application matching custom directory layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-zinc-950 text-zinc-100">
        <header className="p-4 border-b border-zinc-800 flex justify-between items-center max-w-6xl mx-auto">
          <h1 className="text-xl font-bold">Project Application</h1>
          <nav className="flex gap-4 text-sm text-zinc-400">
            <a href="/" className="hover:text-white transition">Home</a>
            <a href="/coupon" className="hover:text-white transition">Coupons</a>
            <a href="/notice" className="hover:text-white transition">Notices</a>
            <a href="/provider" className="hover:text-white transition">Providers</a>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
