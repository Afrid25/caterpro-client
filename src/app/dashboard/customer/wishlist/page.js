import { Wishlist } from "@/components/wishlist/Wishlist";

export const metadata = { title: "Your wishlist | CaterPro" };

export default function WishlistPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="sr-only">Your wishlist</h1>
      <Wishlist />
    </div>
  );
}
