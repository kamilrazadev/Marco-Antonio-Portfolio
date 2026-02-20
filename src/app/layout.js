import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Marco Antonio | Senior Strategic Consultant & Creative Lead",
  description:
    "Senior Strategic Consultant specializing in Mobile & Web Apps, E-books, UI/UX, and Graphic Design. Marco Antonio delivers high-end creative and strategic solutions for global clients.",
  keywords: [
    "Senior Consultant",
    "Marco Antonio",
    "Mobile Apps",
    "Web Apps",
    "UI/UX Design",
    "Graphic Design",
    "E-books",
    "Strategic Communication",
  ],
  authors: [{ name: "Marco Antonio" }],
  openGraph: {
    title: "Marco Antonio | Senior Strategic Consultant",
    description:
      "Expert business support and creative strategy by Marco Antonio.",
    url: "https://marcoantonio.com", // Placeholder
    siteName: "Marco Antonio Portfolio",
    images: [
      {
        url: "/images/profile.jpeg",
        width: 1200,
        height: 630,
        alt: "Marco Antonio - Senior Strategic Consultant",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marco Antonio | Senior Strategic Consultant",
    description:
      "Senior Strategic Consultant specializing in digital solutions and creative design.",
    images: ["/images/profile.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Marco Antonio",
              jobTitle: "Senior Strategic Consultant",
              url: "https://marcoantonio.com",
              image: "https://marcoantonio.com/images/profile.jpeg",
              sameAs: [
                "https://linkedin.com/in/marcoantonio", // Placeholder
                "https://twitter.com/marcoantonio", // Placeholder
              ],
              description:
                "Senior Strategic Consultant specializing in Mobile/Web Apps, E-books, and UI/UX Design.",
            }),
          }}
        />
      </body>
    </html>
  );
}
