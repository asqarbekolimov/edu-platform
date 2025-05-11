import type { Metadata } from "next";
import { Roboto, Space_Grotesk as SpaceGrotesk } from "next/font/google";
import "./globals.css";
import { ChildProps } from "@/types";
import { ThemeProvider } from "@/components/providers/theme.provider";
import { languages } from "@/i18n/settings";
import { dir } from "i18next";
import { ClerkProvider } from "@clerk/nextjs";
import { localization } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

const spaceGrotesk = SpaceGrotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

export const metadata: Metadata = {
  metadataBase: new URL("https://startup.asqarbekdev.uz"),
  title: "Edu praktikum | Dasturlash kurslari",
  description:
    "Edu Praktikum Next.js dasturlash kurslari, amaliyotlar, startup loyihalar va asosiysi sifatli ta'limdir.",
  authors: [{ name: "Asqarbek Olimov", url: "https://startup.asqarbekdev.uz" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "Edu praktikum | Dasturlash kurslari",
    description:
      "Edu Praktikum Next.js dasturlash kurslari, amaliyotlar, startup loyihalar va asosiysi sifatli ta'limdir.",
    type: "website",
    url: "https://startup.asqarbekdev.uz",
    locale: "uz_UZ",
    images: "https://media.graphassets.com/f4jkBWQ6SVaKwySKRNQT",
    countryName: "Uzbekistan",
    siteName: "Edu",
    emails: "info@asqarbekdev.uz",
  },
  keywords:
    "Praktikum, Praktikum edu, NextJS, NextJS to'liq kurs, NextJS kurs, NextJS dasturlash, Startup, Startup loyiha",
};

interface Props extends ChildProps {
  params: { lng: string };
}

function RootLayout({ children, params: { lng } }: Props) {
  return (
    <ClerkProvider localization={localization(lng)}>
      <html lang={lng} dir={dir(lng)} suppressHydrationWarning>
        <body
          className={`${roboto.variable} ${spaceGrotesk.variable} custom-scrollbar overflow-x-hidden`}
          suppressHydrationWarning
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster position="top-center" />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

export default RootLayout;
