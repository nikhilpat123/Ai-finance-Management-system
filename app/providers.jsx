// app/providers.jsx
// "use client";

import { ClerkProvider } from "@clerk/nextjs";
// import { ClerkProvider } from "@clerk/nextjs/app-beta";
import Header from "@/components/header";
import { Toaster } from "sonner";
import React, { useEffect } from "react";

export default function ClientProviders({ children }) {
  // Debugging: detect unexpected class additions and log them
  useEffect(() => {
    const bodyClasses = Array.from(document.body.classList || []);
    if (bodyClasses.length > 1) {
      console.debug("body classes at client mount:", bodyClasses);
    }
  }, []);

  return (
    <ClerkProvider>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Toaster richColors />
      <footer className="bg-blue-50 py-12">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Made with 💗 by Nikhil Pathak</p>
        </div>
      </footer>
    </ClerkProvider>
  );
}
