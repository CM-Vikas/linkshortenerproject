import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";
import "./globals.css";
import { Button } from "@/components/ui/button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LinkShortener",
  description: "A minimal link shortener project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-b from-black via-zinc-950 to-black text-foreground">
        <ClerkProvider
          appearance={{
            theme: shadcn,
          }}
        >
          <header className="border-b border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
              <Link
                href="/"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                Link Shortener
              </Link>
              <div className="flex items-center gap-2">
                <Show when="signed-out">
                  <SignInButton>
                    <Button variant="outline" size="sm">
                      Sign in
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button size="sm">Sign up</Button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <UserButton />
                </Show>
              </div>
            </div>
          </header>
          {children}
          <footer className="border-t border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
            <div className="mx-auto w-full max-w-6xl text-center text-sm text-zinc-300">
              LinkShortener
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
