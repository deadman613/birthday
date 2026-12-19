import "./globals.css";

export const metadata = {
  title: "Happy 20th Birthday, Jaggu",
  description: "A little birthday story made with love for Jaggu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
