import { useAuth } from "../../context/useAuth";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2 className="text-xl font-bold text-foreground">My Profile</h2>
      <p className="mt-1 text-sm text-text-secondary">
        Your account details used for CartAxis.
      </p>
      <dl className="mt-6 divide-y divide-border rounded-card border border-border">
        {[
          ["Full name", user?.name],
          ["Email address", user?.email],
          ["Mobile number", user?.mobile],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-1 p-4 sm:grid-cols-[180px_1fr] sm:gap-4">
            <dt className="text-sm text-text-secondary">{label}</dt>
            <dd className="text-sm font-medium text-foreground">{value || "Not provided"}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-text-muted">
        Profile editing is not available from the current account API.
      </p>
    </div>
  );
};

export default Profile;
