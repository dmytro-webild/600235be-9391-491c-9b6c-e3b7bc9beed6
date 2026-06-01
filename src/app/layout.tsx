import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Project Korea | Gamified Study App for Dreamers',
  description: 'Transform your study sessions into progress towards your dream life with Project Korea. The all-in-one gamified app for students aiming for global universities, medical school, or building an empire.',
  keywords: ["gamified study app, study app, Korea study, Harvard, Oxford, medical school, business empire, student app, productivity app, AI dream coach, scholarship finder, TOPIK tracker, focus mode, study groups, rewards"],
  openGraph: {
    "title": "Project Korea | Gamified Study App for Dreamers",
    "description": "Transform your study sessions into progress towards your dream life with Project Korea. The all-in-one gamified app for students aiming for global universities, medical school, or building an empire.",
    "url": "https://www.projectkorea.com",
    "siteName": "PROJECT KOREA",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-vector/hand-drawn-flat-design-scavenger-hunt_23-2149296647.jpg",
        "alt": "Project Korea app dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Project Korea | Gamified Study App for Dreamers",
    "description": "Transform your study sessions into progress towards your dream life with Project Korea. The all-in-one gamified app for students aiming for global universities, medical school, or building an empire.",
    "images": [
      "http://img.b2bpic.net/free-vector/hand-drawn-flat-design-scavenger-hunt_23-2149296647.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
