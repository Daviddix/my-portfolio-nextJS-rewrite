import type { Metadata } from "next";
import "./App.css"

export const metadata: Metadata = {
  title: "Nsikan-David | Frontend Heavy Fullstack Developer",
  description: "Hey there! I am Emmanuel Nsikan-David, a fullstack developer with a focus on frontend development. I design and build web applications that not only look good but are easy to use.",
  keywords: ["Nsikan-David", "Emmanuel Nsikan-David", "Nsikan-David Portfolio", "Frontend Developer", "Fullstack Developer", "Web Developer", "React Developer", "Next.js Developer", "JavaScript Developer", "TypeScript Developer", "CSS Developer", "HTML Developer", "Portfolio"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
