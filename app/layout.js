import "./globals.css";

export const metadata = {
  title: "Junkdecoded Mini Recipe Vault",
  description: "Free macro-friendly recipe vault from Junkdecoded."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
