import { NavLink, Outlet, useNavigate } from "react-router-dom";
import type { ComponentProps } from "react";
import Header from "../components/common/Header";
import Container from "../components/common/Container";
import Icon from "../components/ui/Icon";
import Footer from "../components/common/Footer";
import { useAuth } from "../context/useAuth";
const navigation = [
  { label: "Overview", path: "/account", icon: "IconLayoutDashboard" },
  { label: "My Profile", path: "/account/profile", icon: "IconUser" },
  { label: "My Orders", path: "/account/orders", icon: "IconPackage" },
  { label: "My Addresses", path: "/account/addresses", icon: "IconMapPin" },
];

const AccountLayout = () => {
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Unable to log out:", error);
      navigate("/login", {
        replace: true,
        state: { logoutError: "Unable to confirm logout with the server." },
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-8">
        <Container>
          <h1 className="mb-7 text-2xl font-bold">My Account</h1>

          <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
            <aside className="h-fit rounded-card border border-border bg-surface p-4">
              <nav className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/account"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-button px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-accent text-primary"
                          : "text-text-secondary hover:bg-surface-secondary"
                      }`
                    }
                  >
                    <Icon name={item.icon as ComponentProps<typeof Icon>["name"]} size={19} />
                    {item.label}
                  </NavLink>
                ))}
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="flex items-center gap-3 rounded-button px-4 py-3 text-left text-sm font-medium text-text-secondary transition-colors hover:bg-surface-secondary"
                >
                  <Icon name="IconLogout" size={19} />
                  Logout
                </button>
              </nav>
            </aside>

            <section className="min-w-0 rounded-card border border-border bg-surface p-5 sm:p-6">
              <Outlet />
            </section>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default AccountLayout;