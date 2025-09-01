import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../contexts/ThemeContext";

export const metadata = {
  title: "AlphaOne",
  description: "Freelancer • Open to Work • Web & AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="container-max py-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
