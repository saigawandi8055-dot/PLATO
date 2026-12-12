import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PLATO | Ambrosia — Fuel Like a God",
  description:
    "AI-powered nutrition, smart hydration, and Divine Swaps for mortals and Olympians. Track macros, scan Indian and global meals, and master your junk budget.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ambrosia",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0F",
};

import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { AuthProvider } from "@/lib/supabase/AuthProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      style={{
        "--font-cinzel": "'Cinzel', Georgia, 'Times New Roman', serif",
        "--font-inter": "'Inter', Arial, Helvetica, sans-serif",
      } as React.CSSProperties}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var path = window.location.pathname || '';
                  if (path === '/' || path.startsWith('/login') || path.startsWith('/signup') || path.startsWith('/auth')) {
                    document.documentElement.setAttribute('data-theme', 'obsidian');
                    return;
                  }
                  var stored = localStorage.getItem('ambrosia_theme');
                  var theme = stored || 'auto';
                  if (theme === 'auto') {
                    var hour = new Date().getHours();
                    theme = (hour >= 6 && hour < 18) ? 'marble' : 'obsidian';
                  } else if (theme === 'olympus') {
                    theme = 'marble';
                  } else if (theme === 'poseidon') {
                    theme = 'aegean';
                  } else if (theme === 'nyx') {
                    theme = 'obsidian';
                  } else if (theme === 'athena') {
                    theme = 'amethyst';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'obsidian');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-bg-base text-text-primary antialiased selection:bg-accent-gold/20 selection:text-accent-gold">
        <AuthProvider>
          <ServiceWorkerRegister />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
