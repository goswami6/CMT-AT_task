import "./globals.css";
import Navbar from "../components/Navbar";
import FloatingButtons from "../components/FloatingButtons";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata = {
  title: "Empire Blue",
  description: "World's First Non-Expiry Water",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <FloatingButtons /> {/* Client Component */}
        <ScrollToTop />
      </body>
    </html>
  );
}
