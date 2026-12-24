import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import Container from "./Container";
import Icon from "../ui/Icon";
import { useAuth } from "../../context/useAuth";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Fashion", href: "/category/fashion" },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Home & Living", href: "/category/home-living" },
  { label: "Beauty", href: "/category/beauty" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.error("Unable to log out:", error);
      navigate("/login", {
        state: { logoutError: "Unable to confirm logout with the server." },
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-background">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-foreground lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "IconX" : "IconMenu2"} size={24} />
            </button>
            <Link to="/" aria-label="CartAxis home">
              <Logo size="md" />
            </Link>
          </div>

          <div className="hidden max-w-xl flex-1 md:block">
            <div className="flex items-center rounded-button border border-border bg-background px-4">
              <Icon name="IconSearch" size={20} className="text-text-secondary" />
              <input
                type="search"
                placeholder="Search products, brands and more..."
                className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-text-muted"
              />
              <button type="button" aria-label="Search" className="text-primary">
                <Icon name="IconArrowRight" size={20} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="text-foreground transition-colors hover:text-primary"
            >
              <Icon name="IconHeart" size={22} />
            </Link>
            <Link
              to="/account"
              aria-label="My Account"
              className="hidden text-foreground transition-colors hover:text-primary sm:block"
            >
              <Icon name="IconUser" size={22} />
            </Link>
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="hidden text-sm font-medium text-text-secondary hover:text-primary sm:block"
              >
                Logout
              </button>
            )}
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative text-foreground transition-colors hover:text-primary"
            >
              <Icon name="IconShoppingCart" size={23} />
            </Link>
          </div>
        </div>

        <div className="pb-4 md:hidden">
          <div className="flex items-center rounded-button border border-border bg-background px-3">
            <Icon name="IconSearch" size={19} className="text-text-secondary" />
            <input
              type="search"
              placeholder="Search products..."
              className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
            />
          </div>
        </div>
      </Container>

      <nav className="hidden border-y border-border lg:block">
        <Container>
          <div className="flex items-center justify-center gap-8 py-3">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {menuOpen && (
        <nav className="border-t border-border bg-surface lg:hidden">
          <Container>
            <div className="flex flex-col py-3">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3 text-sm font-medium text-foreground last:border-0 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-foreground hover:text-primary"
              >
                My Account
              </Link>
              {isAuthenticated && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    void handleLogout();
                  }}
                  className="py-3 text-left text-sm font-medium text-foreground hover:text-primary"
                >
                  Logout
                </button>
              )}
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Header;
