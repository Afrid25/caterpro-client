import { Bricolage_Grotesque, Figtree, Hind_Siliguri } from "next/font/google";
import { AssistantProvider } from "@/components/assistant/AssistantProvider";
import { WishlistProvider } from "@/components/wishlist/WishlistProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Supplies the taka sign and Bangla names.
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali"],
  weight: ["400", "600"],
});

export const metadata = {
  title: "CaterPro",
  description: "Request fixed-price catering packages for your event and pay online after it.",
};

// "cover" makes env(safe-area-inset-*) work on phones with a notch.
export const viewport = {
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${bricolage.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Package photos come from here. React moves this into the head. */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <WishlistProvider>
          <AssistantProvider>{children}</AssistantProvider>
        </WishlistProvider>
        <Toaster />
      </body>
    </html>
  );
}
