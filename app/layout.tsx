import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
const title = "Utsav Vaghela | AI/ML & Full-Stack Developer";
const description =
  "Explore Utsav Vaghela’s machine learning and web development projects, including FraudGuard-AI and ResearchMind.";
export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Utsav Vaghela" }],
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/geist.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <ThemeProvider
          attribute="data-theme"
          storageKey="utsav-theme"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
