import Header from "@/components/Header";
import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import ScrollToHash from "@/components/ScrollToHash";
import "./globals.css";
import type { Metadata } from "next";
import { PRODUCTION_URL } from "@/constants";

const schibstedGrotesk = Schibsted_Grotesk({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(PRODUCTION_URL),
  title: {
    default: "Alfonsus Avianto Chandrawan, Software Engineer",
    template: "%s | Alfonsus Avianto Chandrawan",
  },
  description:
    "Software engineer at Traveloka in Jakarta, building web and mobile products with React, Next.js and TypeScript.",
  keywords: [
    "Alfonsus Avianto Chandrawan",
    "Software Engineer",
    "Frontend Engineer",
    "Web Developer",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Portfolio",
    "Web Design",
    "User Interface",
    "User Experience",
    "Coding",
  ],
  authors: [{ name: "Alfonsus Avianto Chandrawan" }]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body suppressHydrationWarning={true} className={schibstedGrotesk.className}>
        <ScrollToHash />
        <Header />
        <main>{children}</main>
        <Footer />
        <Script id="clarity_tracker">
          {`(function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "j9t4zrzjde");`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-TDEJ6LR38N" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
  
            gtag('config', 'G-TDEJ6LR38N');
          `}
        </Script>
      </body>
    </html>
  );
}
