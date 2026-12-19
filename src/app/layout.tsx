import type { Metadata } from "next";
import "./globals.css";

const appTitle =
  process.env.NEXT_PUBLIC_APP_NAME?.trim() || "No Spend Challenge Tracker";

export const metadata: Metadata = {
  title: `${appTitle} — Build Spending Discipline & Earn Streak Badges`,
  description:
    "Track consecutive days without non-essential spending, collect milestone streak badges, log resisted temptations, and monitor your savings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('nosc_theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'dark' || (!stored && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#f5f6f2] text-stone-900 transition-colors duration-200 dark:bg-[#0b1210] dark:text-stone-100">
        {children}
      </body>
    </html>
  );
}
