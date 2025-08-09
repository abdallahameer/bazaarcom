"use client";

import { ToastContainer } from "react-toastify";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = new QueryClient();
  return (
    <html className="flex flex-col " dir="rtl" lang="ar">
      <QueryClientProvider client={queryClient}>
        <body>{children}</body>
      </QueryClientProvider>
      <ToastContainer />
    </html>
  );
}
