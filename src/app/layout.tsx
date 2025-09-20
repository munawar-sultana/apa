// src/app/layout.tsx
import "./globals.css";
import React from "react";

export const metadata = {
  title: "Gym Club",
  description: "Gym Club - Fitness | Classes | Contact",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ur" dir="ltr">
      <body className="bg-gray-50 text-gray-800 antialiased">
        <div className="min-h-screen flex flex-col">
          <header className="bg-white/80 backdrop-blur-sm shadow-sm">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
              <h1 className="text-xl font-bold">Gym Club</h1>
              <nav>
                <ul className="flex gap-4">
                  <li><a href="#home" className="hover:underline">Home</a></li>
                  <li><a href="#about" className="hover:underline">About</a></li>
                  <li><a href="#classes" className="hover:underline">Classes</a></li>
                  <li><a href="#contact" className="hover:underline">Contact</a></li>
                </ul>
              </nav>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>

          <footer className="bg-white/90 border-t mt-8">
            <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm text-gray-600">
              © {new Date().getFullYear()} Gym Club — All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
