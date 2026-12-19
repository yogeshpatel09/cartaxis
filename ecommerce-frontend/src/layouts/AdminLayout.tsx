import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Logo from "../components/common/Logo";
import Icon from "../components/ui/Icon";

const navigation = [
  { label: "Dashboard", path: "/admin", icon: "IconLayoutDashboard", end: true },
  { label: "Products", path: "/admin/products", icon: "IconPackage" },
  { label: "Categories", path: "/admin/categories", icon: "IconCategory" },
  { label: "Orders", path: "/admin/orders", icon: "IconShoppingBag" },
  { label: "Customers", path: "/admin/customers", icon: "IconUsers" },
  { label: "Inventory", path: "/admin/inventory", icon: "IconBuildingWarehouse" },
  { label: "Payments", path: "/admin/payments", icon: "IconCreditCard" },
  { label: "Coupons", path: "/admin/coupons", icon: "IconDiscount2" },
  { label: "Banners", path: "/admin/banners", icon: "IconPhoto" },
  { label: "Reports", path: "/admin/reports", icon: "IconChartBar" },
  { label: "Settings", path: "/admin/settings", icon: "IconSettings" },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#4A332C] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <Logo size="sm" className="[&_span]:!text-white" />

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <Icon name="IconX" size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-button px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon name={item.icon as any} size={19} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <NavLink
            to="/"
            className="flex items-center gap-3 rounded-button px-4 py-3 text-sm text-white/75 hover:bg-white/10 hover:text-white"
          >
            <Icon name="IconLogout" size={19} />
            Back to Store
          </NavLink>
        </div>
      </aside>

      {/* Main Area */}
      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="text-foreground lg:hidden"
              aria-label="Open menu"
            >
              <Icon name="IconMenu2" size={24} />
            </button>

            <span className="font-semibold text-foreground">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="rounded-full p-2 text-text-secondary hover:bg-surface-secondary"
            >
              <Icon name="IconBell" size={21} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
              A
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;