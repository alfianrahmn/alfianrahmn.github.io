import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfian Rahman | Backend Developer",
  description: "Portfolio of Alfian Rahman, a backend developer who enjoys building web platforms, applications, and games.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
