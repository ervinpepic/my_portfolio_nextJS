import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "./auth/Provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

/** RootLayout component representing the root layout of the application.
 *
 * @param {Object} props - The component props.
 * @param {React.ReactNode} props.children - The child components to be rendered within the layout.
 * @returns {JSX.Element} The rendered RootLayout component.
 */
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
    type: "website",
    siteName: "Ervin Pepic Portfolio",
    title: "Ervin Pepic | Software Engineer",
    description:
      "Full-Stack Web, Mobile & Systems Engineer specializing in TypeScript, React, Next.js, Laravel, Python, and Go.",
    url: "https://ervinpepic.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ervin Pepic | Software Engineer",
    description:
      "Full-Stack Web, Mobile & Systems Engineer specializing in TypeScript, React, Next.js, Laravel, Python, and Go.",
  },
  icons: {
    apple: "/static/images/favicons/apple-touch-icon.png",
    icon: "/static/images/favicons/mstile-144x144.png",
  },
  manifest: "/static/images/favicons/site.webmanifest",
  appleWebApp: true,
  keywords: [
    "Ervin Pepic",
    "Software Engineer",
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
