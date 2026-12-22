import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "./auth/Provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  applicationName: "Ervin Pepic Portfolio",
  title: {
    default: "Ervin Pepic | Portfolio",
    template: "%s | Ervin Pepic",
  },
  description:
    "Full-Stack Web, Mobile & Systems Engineer specializing in TypeScript, React, Next.js, Laravel, Python, and Go.",
  metadataBase: new URL("https://ervinpepic.com"),
  alternates: {
    canonical: "./",
  },

  openGraph: {
    title: "Ervin Pepic | Portfolio",
    url: "https://ervinpepic.com",
    siteName: "Ervin Pepic Portfolio",
    description:
      "Full-Stack Web, Mobile & Systems Engineer specializing in TypeScript, React, Next.js, Laravel, Python, and Go.",
    type: "website",
    images: [
      {
        url: "/static/images/profile/open_graph_profile_picture.png",
        width: 1200,
        height: 630,
        alt: "Ervin Pepic — Software Developer",
      },
    ],
  },

  icons: {
    apple: "/static/images/favicons/apple-touch-icon.png",
    icon: "/static/images/favicons/mstile-144x144.png",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ervin Pepic | Portfolio",
    description:
      "Full-Stack Web, Mobile & Systems Engineer specializing in TypeScript, React, Next.js, Laravel, Python, and Go.",
    images: ["/static/images/profile/open_graph_profile_picture.png"],
  },

  manifest: "/static/images/favicons/site.webmanifest",
  appleWebApp: true,
  keywords: [
    "Ervin Pepic",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Web Developer",
    "Mobile Developer",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-gh-bg text-gh-text antialiased selection:bg-emerald-500/30 selection:text-emerald-200`}
      >
          <AuthProvider>
            <main>{children}</main>
          </AuthProvider>
      </body>
    </html>
  );
}
