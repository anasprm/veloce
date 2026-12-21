import "./globals.css";

export const metadata = {
  title: { default:"VELOCE — Digital Solutions", template:"%s — VELOCE" },
  description:"Professional websites, automation and digital systems for growing businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
