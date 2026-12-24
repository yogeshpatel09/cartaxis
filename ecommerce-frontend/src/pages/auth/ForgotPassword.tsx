import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/ui/Icon";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError(
      "Password recovery is not available yet. Please contact support."
    );
  };

  return (
    <div className="w-full max-w-md">
      <div className="rounded-card border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
          <Icon name="IconMail" size={27} />
        </div>

        <h1 className="text-3xl font-bold text-foreground">
          Forgot Password?
        </h1>

        <p className="mt-3 text-sm leading-6 text-text-secondary">
          Enter your registered email address. We will help you recover
          access to your account.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-danger/20 bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            className="mt-5 rounded-lg border border-success/20 bg-success/10 px-4 py-3 text-sm text-success"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your registered email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-button border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-button bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Send Reset Link
          </button>
        </form>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          <Icon name="IconArrowLeft" size={17} />
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;