import { Geist, Geist_Mono, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight:'400',
  subsets:['latin'], 
})

export const metadata = {
  // title: "All foods ",
  title:{
    default:"taxi kitchen",
    template:"%s | taxi kitchen"
  },
  description: "All foods lists",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      className={roboto.className}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <CartProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
