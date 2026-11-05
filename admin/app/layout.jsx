import "./globals.css";

export const metadata = { title: "DS Solution | Content Admin", description: "Manage website pages and SEO metadata." };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
