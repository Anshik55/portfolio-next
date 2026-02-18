import { Inter, Outfit, Fira_Code, Playfair_Display, Merriweather } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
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
    default: "Anshik Thakur — Full Stack Developer",
    template: "%s | Anshik Thakur",
  },
  description:
    "Portfolio of Anshik Thakur — React.js & Django specialist, Solution Analyst at Argusoft. Building scalable applications with clean, maintainable code.",
  keywords: [
    "Anshik Thakur",
    "Full Stack Developer",
    "React.js",
    "Django",
    "Portfolio",
    "Solution Analyst",
    "Argusoft",
    "Next.js",
  ],
  authors: [{ name: "Anshik Thakur" }],
  creator: "Anshik Thakur",
  openGraph: {
    title: "Anshik Thakur — Full Stack Developer",
    description:
      "React.js & Django specialist. Building scalable applications with clean, maintainable code.",
    type: "website",
    locale: "en_US",
    siteName: "Anshik Thakur Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshik Thakur — Full Stack Developer",
    description: "React.js & Django specialist. Portfolio showcasing key projects and skills.",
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
