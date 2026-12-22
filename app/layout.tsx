import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/ClientComponents";
import Header from "@/components/Header";
import Footer from '@/components/Footer';

const sansType = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const monotype = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: 'jdicecco.dev', // sets the browser tab label
};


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
          <div className="min-h-0 w-full flex flex-col flex-1 gap-y-20 overflow-y-auto overflow-x-hidden pt-40 xl:pt-60 pb-10 px-10 md:px-20 lg:px-30 xl:px-40 2xl:px-60 items-center">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
