import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavAccount } from "./NavAccount";
import { NavLinks } from "./NavLinks";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background pt-[env(safe-area-inset-top)]">
      <div className="page-x flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks />
        </nav>
        {/* Visitor version. C08.1 passes the session user to both. */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <NavAccount />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
