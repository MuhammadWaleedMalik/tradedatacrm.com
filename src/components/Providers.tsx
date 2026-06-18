"use client";

import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1a5f7a",
            color: "#fff",
            borderRadius: "12px",
            padding: "14px 20px",
            fontSize: "14px",
            fontWeight: "500",
          },
          success: {
            style: { background: "#059669" },
            iconTheme: { primary: "#fff", secondary: "#059669" },
          },
          error: {
            style: { background: "#dc2626" },
            iconTheme: { primary: "#fff", secondary: "#dc2626" },
          },
        }}
      />
      {children}
    </AuthProvider>
  );
}
