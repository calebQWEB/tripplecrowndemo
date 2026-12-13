import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://tripplecrowndemo.vercel.app"),
  title: {
    default: "Triple Crown College | Ketu, Lagos",
    template: "%s | Triple Crown College",
  },
  description:
    "A school community in Ketu, Lagos, raising disciplined, well-grounded learners through academic excellence and character.",
  openGraph: {
    title: "Triple Crown College | Ketu, Lagos",
    description:
      "A school community in Ketu, Lagos, raising disciplined, well-grounded learners through academic excellence and character.",
    url: "/",
    siteName: "Triple Crown College",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/logo-1.png",
        alt: "Triple Crown College logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triple Crown College | Ketu, Lagos",
    description:
      "A school community in Ketu, Lagos, raising disciplined, well-grounded learners through academic excellence and character.",
    images: ["/images/logo-1.png"],
  },
  icons: {
    icon: "/images/logo-1.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
