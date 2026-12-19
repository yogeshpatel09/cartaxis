import { Outlet, Link } from "react-router-dom";
import Logo from "../components/common/Logo";

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-surface px-5 py-4">
        <Link to="/">
          <Logo size="md" />
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-border py-4 text-center text-xs text-text-secondary">
        © {new Date().getFullYear()} CartAxis. All rights reserved.
      </footer>
    </div>
  );
};

export default AuthLayout;