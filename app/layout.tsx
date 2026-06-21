import type { Metadata } from "next";
import { inter, jetbrainsMono } from "@/lib/fonts";
import "@/styles/tailwind.css";
import "@/styles/globals.scss";
import LayoutWrapper from "@/app/components/layout-wrapper";

export const metadata: Metadata = {
  title: "AuditNode - Home Inspection Manager",
  description: "Advanced scheduling, inspections, and report generation for solo home inspectors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="h-full">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
