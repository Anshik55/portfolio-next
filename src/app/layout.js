import { Inter, Outfit, Fira_Code, Playfair_Display, Merriweather } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import { PROFILE } from "@/data";
import "./globals.css";

// ─── next/font: Self-hosted Google Fonts with zero layout shift ─────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

// ─── Next.js Metadata API: SEO metadata rendered at build time ──────────────
export const metadata = {
  title: {
    default: `${PROFILE.name} — ${PROFILE.title}`,
    template: "%s | Anshik Thakur",
  },
  description:
    `Portfolio of ${PROFILE.name} — ${PROFILE.title} focused on AI systems, RAG architecture, secure multi-tenant infrastructure, and scalable product engineering.`,
  keywords: [
    PROFILE.name,
    PROFILE.title,
    "React.js",
    "Node.js",
    "RAG Architecture",
    "Azure",
    "PostgreSQL",
    "OAuth 2.0",
    "Row-Level Security",
    "Portfolio",
    "Solution Analyst",
    "Argusoft",
    "Next.js",
  ],
  authors: [{ name: "Anshik Thakur" }],
  creator: "Anshik Thakur",
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description:
      "AI systems, secure cloud infrastructure, and full-stack engineering across React.js, Node.js, Azure, and PostgreSQL.",
    type: "website",
    locale: "en_US",
    siteName: "Anshik Thakur Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.title}`,
    description: "Portfolio showcasing AI systems, secure cloud architecture, and full-stack product engineering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ─── Root Layout: Server Component wrapping the entire app ──────────────────
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${firaCode.variable} ${playfair.variable} ${merriweather.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
