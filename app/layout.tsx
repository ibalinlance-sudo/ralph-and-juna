import type { Metadata, Viewport } from "next";
import { Playfair_Display, EB_Garamond, Pinyon_Script } from "next/font/google";
import { getContent } from "@/lib/content";
import { shareMeta, siteUrl } from "@/lib/seo";
import { themeCss } from "@/lib/theme";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display" });
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export async function generateMetadata(): Promise<Metadata> {
  const w = await getContent();
  const couple = `${w.groom} & ${w.bride}`;
  return {
    metadataBase: new URL(siteUrl),
    applicationName: couple,
    keywords: [...new Set([couple, `${w.groom} and ${w.bride}`, `${w.bride} and ${w.groom}`, `${w.groomFull} and ${w.brideFull}`, `${w.groom} and ${w.bride} wedding`, `${w.groomFull.split(" ").pop()} ${w.brideFull.split(" ").pop()} wedding`, "wedding", "wedding invitation", "Sultan Kudarat wedding", "Isulan wedding", "Tacurong City wedding", `${w.groom} and ${w.bride} wedding invitation`, "RSVP", w.dateLabel, w.ceremony.name, w.reception.name, w.hashtag].filter(Boolean))],
    authors: [{ name: couple }],
    creator: couple,
    category: "wedding",
    appleWebApp: { capable: true, title: couple, statusBarStyle: "black-translucent" },
    formatDetection: { telephone: false, email: false, address: false },
    ...shareMeta(w),
  };
}

export const viewport: Viewport = { themeColor: "#f9dff0", colorScheme: "light", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // fonts & colours chosen in the dashboard (validated in lib/theme.ts)
  const theme = themeCss((await getContent()).theme);
  // the dashboard keeps the original fonts, whatever the site uses
  const css = theme && `${theme}html:root:has(.db){--font-display:${playfair.style.fontFamily};--font-body:${garamond.style.fontFamily};--font-script:${script.style.fontFamily}}`;
  return (
    <html lang="en" className={`${playfair.variable} ${garamond.variable} ${script.variable}`}>
      {css && <head><style id="wedding-theme" dangerouslySetInnerHTML={{ __html: css }} /></head>}
      <body>{children}</body>
    </html>
  );
}
