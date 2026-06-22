import type { Metadata } from "next";
import "./globals.css";

const interVariable = "--font-inter";
const jetbrainsMonoVariable = "--font-mono";

import { ThemeProvider } from "@/components/providers/theme-provider";

export const metadata: Metadata = {
  title: "Protim Chandra Roy - Software Developer",
  description: "Portfolio of Protim Chandra Roy, a Full-Stack Web Developer and Software Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${interVariable} ${jetbrainsMonoVariable} antialiased bg-background text-text-primary selection:bg-white/20 selection:text-white`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            {/* Navbar placeholder */}
            <main className="flex-grow">{children}</main>
            {/* Footer placeholder */}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
