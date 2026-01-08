import type { Metadata } from "next";
import "./globals.css";
import { QueryClient } from "@tanstack/react-query";
import Providers from './Providers';

export const metadata: Metadata = {
  title: 'Promotions App',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
