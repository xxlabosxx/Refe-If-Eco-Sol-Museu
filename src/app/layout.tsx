import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { ReferenceDrawerProvider } from "@/context/ReferenceDrawerContext";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { ReferenceDrawer } from "@/components/ui/ReferenceDrawer";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Dia Nacional da Economia Solidária (15 de Dezembro) & Rede IF-EcoSol | Museu Digital",
  description:
    "Exposição digital e scrollytelling editorial com rigor acadêmico sobre a história da Economia Solidária no Brasil, a Lei nº 15.068/2024 (Lei Paul Singer) e a Rede IF-EcoSol.",
  keywords: [
    "Economia Solidária",
    "15 de dezembro",
    "Rede IF-EcoSol",
    "Paul Singer",
    "Lei 15.068/2024",
    "Chico Mendes",
    "Tecnologia Social",
    "SICOOPES",
  ],
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${sourceSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-surface)] text-[var(--color-ink)] antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--color-surface)]"
        >
          Ir para o conteúdo principal
        </a>
        <ReferenceDrawerProvider>
          <SmoothScrollProvider>
            {children}
            <ReferenceDrawer />
          </SmoothScrollProvider>
        </ReferenceDrawerProvider>
      </body>
    </html>
  );
}
