import "./globals.css";

export const metadata = {
  title: "Cab Booking App",
  description: "Uber-like cab booking app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}