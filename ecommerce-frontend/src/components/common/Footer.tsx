import Logo from "./Logo";
import Container from "./Container";
import Icon from "../ui/Icon";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "Fashion", href: "/category/fashion" },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Home & Living", href: "/category/home-living" },
  { label: "Beauty", href: "/category/beauty" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Return Policy", href: "/return-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const Footer = () => {
  return (
    <footer className="mt-16 bg-surface-secondary">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Logo size="lg" />

            <p className="mt-4 max-w-xs text-sm leading-6 text-text-secondary">
              Discover everything you need, all in one place. Shop your
              favourite products with a seamless shopping experience.
            </p>

            <div className="mt-5 flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-text-secondary hover:text-primary"
              >
                <Icon name="IconBrandInstagram" size={21} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="text-text-secondary hover:text-primary"
              >
                <Icon name="IconBrandFacebook" size={21} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="text-text-secondary hover:text-primary"
              >
                <Icon name="IconBrandYoutube" size={21} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Shop</h3>

            <ul className="space-y-3">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-text-secondary hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Customer Support</h3>

            <ul className="space-y-3">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-text-secondary hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-base font-semibold">Stay Connected</h3>

            <p className="mb-4 text-sm leading-6 text-text-secondary">
              Subscribe to get updates about new arrivals and exclusive offers.
            </p>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="flex overflow-hidden rounded-button border border-border bg-surface"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-primary px-4 text-white transition-colors hover:bg-primary-dark"
              >
                <Icon name="IconArrowRight" size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-5 text-center sm:flex-row">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} CartAxis. All rights reserved.
          </p>

          <p className="text-xs text-text-secondary">
            All Your Shopping, One Destination.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;