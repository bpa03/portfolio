import type {Metadata} from "next";
import {Fira_Code, Fira_Mono} from "next/font/google";

// Components
import Header from "@/components/header";
import Hero from "@/components/hero";

// CSS
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const firaMono = Fira_Mono({
  variable: "--font-fira-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Baldassare Pugliese | Full-Stack Developer",
  description:
    "Portfolio of Baldassare Pugliese, a skilled full-stack developer specializing in modern web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${firaCode.variable} ${firaMono.variable} antialiased`}>
        <div className="container mx-auto px-14 font-sans">
          <Header />
          <Hero />
          {children}
        </div>
      </body>
    </html>
  );
}
