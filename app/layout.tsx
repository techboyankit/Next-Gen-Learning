// Ignore missing type declarations for side-effect CSS import
// @ts-ignore
import "./globals.css";

export const metadata = {
  title: "Next Gen Learning",
  description: "Student Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}