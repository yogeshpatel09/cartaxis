import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import type { IAddress } from "../../interfaces/address";
import {
  deleteAddress,
  getAddresses,
  setDefaultAddress,
} from "../../services/api/address";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

const Addresses = () => {
  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const fetchAddresses = useCallback(async () => {
    try {
      const response = await getAddresses();
      setError("");
      setAddresses(response.data.data);
    } catch (requestError) {
      console.error("Unable to load addresses:", requestError);
      setError("Unable to load your addresses. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retryAddresses = () => {
    setLoading(true);
    void fetchAddresses();
  };

  useEffect(() => {
    // The request updates state only after its API promise settles.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchAddresses();
  }, [fetchAddresses]);

  const handleDefault = async (id: number) => {
    try {
      setBusyId(id);
      setError("");
      await setDefaultAddress(id);
      await fetchAddresses();
    } catch (requestError) {
      console.error("Unable to set default address:", requestError);
      setError("Unable to select this address as your default.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setBusyId(id);
      setError("");
      await deleteAddress(id);
      await fetchAddresses();
    } catch (requestError) {
      console.error("Unable to delete address:", requestError);
      setError(
        axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message ?? "Unable to delete this address."
          : "Unable to delete this address."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">My Addresses</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Manage the addresses used for your deliveries.
          </p>
        </div>
        <Link
          to="/account/addresses/new"
          className="rounded-button bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Add Address
        </Link>
      </div>

      {error && !loading && addresses.length > 0 && (
        <p role="alert" className="mb-4 text-sm text-danger">{error}</p>
      )}
      {loading ? (
        <LoadingState message="Loading addresses..." />
      ) : error && addresses.length === 0 ? (
        <ErrorState title="Addresses Unavailable" message={error} onRetry={retryAddresses} />
      ) : addresses.length === 0 ? (
        <EmptyState
          icon="IconMapPin"
          title="No Addresses Yet"
          message="Add a delivery address to make checkout quicker."
          actionLabel="Add Address"
          onAction={() => window.location.assign("/account/addresses/new")}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <article key={address.id} className="rounded-card border border-border p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-foreground">{address.full_name}</p>
                  <p className="mt-1 text-sm text-text-secondary">{address.mobile}</p>
                </div>
                <span className="rounded-full bg-surface-secondary px-2.5 py-1 text-xs capitalize text-text-secondary">
                  {address.address_type}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {address.address_line1}
                {address.address_line2 ? `, ${address.address_line2}` : ""}
                {address.landmark ? `, ${address.landmark}` : ""}
                <br />
                {address.city}, {address.state} {address.pincode}
                <br />
                {address.country}
              </p>
              {address.is_default && (
                <p className="mt-3 text-xs font-semibold text-primary">Default address</p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                {!address.is_default && (
                  <button
                    type="button"
                    disabled={busyId === address.id}
                    onClick={() => void handleDefault(address.id)}
                    className="font-medium text-primary disabled:opacity-50"
                  >
                    Set as default
                  </button>
                )}
                <Link to={`/account/addresses/${address.id}`} className="font-medium text-primary">
                  Edit
                </Link>
                <button
                  type="button"
                  disabled={busyId === address.id}
                  onClick={() => void handleDelete(address.id)}
                  className="font-medium text-danger disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Addresses;
