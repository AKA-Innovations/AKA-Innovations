import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import CreativeScrollWrapper from "@/components/school-erp/CreativeScrollWrapper";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { AnalyticsTracker } from "@/components/analytics/tracker";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.akainnovations.com'),
  title: {
    default: "AKA Innovations | Digital Engineering & Product Solutions",
    template: "%s | AKA Innovations",
  },
  description: "Transforming ideas into digital reality. AKA Innovations specializes in high-quality software engineering, product health assessments, and digital transformation.",
  keywords: [
    "Software Engineering Team",
    "Digital Transformation",
    "Product Health",
    "Enterprise SaaS Development",
    "Scalable System Architecture",
    "React & Next.js Development",
    "Cloud Infrastructure (AWS/Google Cloud)",
    "Secure Data Pipelines",
    "Backend Optimization",
    "Product Engineering",
    "MVP Development",
    "Best School ERP India",
    "Agentic AI School ERP",
    "School Management Software India",
    "Healthcare Software Development",
    "Medical App Development Company",
    "Custom Telemedicine Software"
  ],
  authors: [{ name: "AKA Innovations" }],
  creator: "AKA Innovations",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.akainnovations.com",
    siteName: "AKA Innovations",
    title: "AKA Innovations | Digital Engineering & Agentic AI Solutions",
    description: "Transforming ideas into digital reality. AKA Innovations specializes in high-quality software engineering, product health assessments, Agentic School ERP, and Healthcare AI solutions.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AKA Innovations",
      },
    ],
  },
  verification: {
    google: "7AVqDZIJQYuXaxH0ktbLhuscrCCuXUG4UZtbUKeUOMw",
  },
  twitter: {
    card: "summary_large_image",
    title: "AKA Innovations | Digital Engineering & Agentic AI Solutions",
    description: "Transforming ideas into digital reality. AKA Innovations specializes in high-quality software engineering, Agentic School ERP, and Healthcare solutions.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://www.akainnovations.com/#organization",
        "name": "AKA Innovations",
        "alternateName": "@akainnovations",
        "url": "https://www.akainnovations.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.akainnovations.com/logo.png",
          "width": 512,
          "height": 512
        },
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Lucknow",
          "addressRegion": "Uttar Pradesh",
          "addressCountry": "IN"
        },
        "areaServed": ["IN", "US", "Global"],
        "founder": [
          { "@type": "Person", "name": "Aditya Kumar", "url": "https://www.akainnovations.com/team/aditya-kumar" },
          { "@type": "Person", "name": "Karan Gangwar", "url": "https://www.akainnovations.com/team/karan-gangwar" },
          { "@type": "Person", "name": "Ayush Sahu", "url": "https://www.akainnovations.com/team/ayush-sahu" }
        ],
        "sameAs": [
          "https://www.akainnovations.com/profile",
          "https://in.linkedin.com/in/akainnovations",
          "https://www.instagram.com/akainnovations"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "admin@akainnovations.com",
          "contactType": "customer service",
          "availableLanguage": ["English", "Hindi"]
        }
      },
      {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "SiteNavigationElement",
            "position": 1,
            "name": "Services",
            "url": "https://www.akainnovations.com/services"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "School ERP",
            "url": "https://www.akainnovations.com/school-erp"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Farm Mitra",
            "url": "https://www.akainnovations.com/farm-mitra"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Health Connect",
            "url": "https://www.akainnovations.com/producthealth"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Brand Profile",
            "url": "https://www.akainnovations.com/profile"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 6,
            "name": "Contact Us",
            "url": "https://www.akainnovations.com/contact"
          }
        ]
      },
      {
        "@type": "WebSite",
        "name": "AKA Innovations",
        "url": "https://www.akainnovations.com",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.akainnovations.com/search?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <AnalyticsTracker />
          <CreativeScrollWrapper>
            {children}
          </CreativeScrollWrapper>
          <Toaster position="bottom-right" toastOptions={{ duration: 4000 }} />
          <WhatsAppButton variant="floating" />
        </ThemeProvider>
      </body>
    </html>
  );
}
