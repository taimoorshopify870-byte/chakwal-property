import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Chakwal Estates | Premium C2C & Verified Broker Real Estate",
  description: "Experience premium, secure real estate in Chakwal, Pakistan. Buy or rent verified homes (Ghar), plots, and shops in Model Town, Civil Lines, Talagang Road, and more.",
  keywords: "Chakwal Real Estate, Verified Brokers, C2C Property Pakistan, Model Town Chakwal, Civil Lines Chakwal, Buy House Chakwal, Plot for Sale Chakwal",
  authors: [{ name: "Chakwal Estates" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-gray-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
        <div className="flex-grow flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
