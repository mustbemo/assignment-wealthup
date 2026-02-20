import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-ui-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wealthup Dashboard",
  description: "Personalized financial roadmap and score insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunitoSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
