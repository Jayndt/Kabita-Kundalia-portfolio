import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Dr. Kabita Kundalia — Experimental Nuclear Astrophysicist",
  description:
    "Personal portfolio of Dr. Kabita Kundalia, Postdoctoral Research Assistant in the Gamma Driven Experiments Department at ELI-NP / IFIN-HH, Romania. PhD in Experimental Nuclear Astrophysics from Bose Institute, Kolkata.",
  keywords: [
    "Dr. Kabita Kundalia",
    "Kabita Kundalia",
    "Nuclear Astrophysics",
    "ELI-NP",
    "IFIN-HH",
    "Bose Institute",
    "HIE-ISOLDE",
    "CERN",
    "ELISSA",
    "mini-TPC",
  ],
  openGraph: {
    title: "Dr. Kabita Kundalia — Experimental Nuclear Astrophysicist",
    description:
      "Postdoctoral Research Assistant at ELI-NP / IFIN-HH, Romania. Experimental Nuclear Astrophysics, HIE-ISOLDE CERN, ELISSA & mini-TPC.",
    type: "profile",
    images: [
      {
        url: "/assets/portraits/prague-vysehrad-2025.jpg",
        width: 1280,
        height: 1580,
        alt: "Dr. Kabita Kundalia — Vyšehrad, Prague, 2025",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Kabita Kundalia — Experimental Nuclear Astrophysicist",
    description:
      "Postdoctoral Research Assistant at ELI-NP / IFIN-HH, Romania.",
    images: ["/assets/portraits/prague-vysehrad-2025.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#242424]">
        {children}
      </body>
    </html>
  );
}
