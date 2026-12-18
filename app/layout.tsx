import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trisotech — Make complexity governable",
  description: "A concept refresh for Trisotech: explicit decisions, predictable workflows and governed AI for regulated operations.",
  metadataBase: new URL("https://trisotech.com"),
  openGraph: {
    title: "Trisotech — Make complexity governable",
    description: "Explicit decisions. Predictable workflows. Governed AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
