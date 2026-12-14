import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/ClientComponents";
import Header from "@/components/Header";

const sansType = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const monotype = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sansType.variable} ${monotype.variable} h-full antialiased `}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-full flex flex-col bg-[url(/site/bg-light.png)] dark:bg-[url(/site/bg-dark.png)] text-black dark:text-white ">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          {children}
          <div className="absolute right-5 bottom-5">
            <ThemeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
