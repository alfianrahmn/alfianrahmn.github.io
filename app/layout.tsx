import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alfianrahmn.github.io"),
  title: "Alfian Rahman | Backend & AI Platform Engineer",
  description: "Backend and AI platform engineer with 10+ years of experience in Java, Spring Boot, Python, REST APIs, machine-learning integration, AWS, and multi-tenant systems.",
  keywords: [
    "Backend Engineer",
    "AI Platform Engineer",
    "Java",
    "Spring Boot",
    "Python",
    "Machine Learning Integration",
    "AWS",
    "REST APIs",
    "React",
    "Multi-tenant Systems",
  ],
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
