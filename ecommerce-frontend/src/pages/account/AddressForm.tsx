import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import type { AddressType, ICreateAddress } from "../../interfaces/address";
import { createAddress, getAddress, updateAddress } from "../../services/api/address";
import LoadingState from "../../components/common/LoadingState";

const blankAddress: ICreateAddress = {
  full_name: "",
  mobile: "",
  address_line1: "",
  address_line2: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  address_type: "home",
};

const AddressForm = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id && id !== "new");
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState<ICreateAddress>(blankAddress);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing || !id) return;
    const loadAddress = async () => {
      try {
        const response = await getAddress(Number(id));
        const address = response.data.data;
        setForm({
          full_name: address.full_name,
          mobile: address.mobile,
          address_line1: address.address_line1,
          address_line2: address.address_line2 ?? "",
          landmark: address.landmark ?? "",
          city: address.city,
          state: address.state,
          pincode: address.pincode,
          country: address.country,
          address_type: address.address_type,
        });
      } catch (requestError) {
        console.error("Unable to load address:", requestError);
        setError("Unable to load this address. It may have been removed.");
      } finally {
        setLoading(false);
      }
    };
    void loadAddress();
  }, [id, isEditing]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!/^\d{10}$/.test(form.mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }

    try {
      setSaving(true);
      const addressData = {
        ...form,
        full_name: form.full_name.trim(),
        address_line1: form.address_line1.trim(),
        address_line2: form.address_line2?.trim() || null,
        landmark: form.landmark?.trim() || null,
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
      };
      if (isEditing && id) {
        await updateAddress(Number(id), addressData);
      } else {
        await createAddress(addressData);
      }
      const returnPath = (location.state as { from?: string } | null)?.from;
      navigate(returnPath === "/checkout" ? returnPath : "/account/addresses", {
        replace: true,
      });
    } catch (requestError) {
      console.error("Unable to save address:", requestError);
      setError(
        axios.isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message ?? "Unable to save this address."
          : "Unable to save this address."
      );
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: keyof ICreateAddress, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  if (loading) return <LoadingState message="Loading address..." />;

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-xl font-bold text-foreground">
          {isEditing ? "Edit Address" : "Add Address"}
        </h2>
        <p className="mt-1 text-sm text-text-secondary">Enter your delivery details.</p>
      </div>
      {error && <p role="alert" className="mb-4 text-sm text-danger">{error}</p>}
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        {([
          ["full_name", "Full name", "text"],
          ["mobile", "Mobile number", "tel"],
          ["address_line1", "Address line 1", "text"],
          ["address_line2", "Address line 2 (optional)", "text"],
          ["landmark", "Landmark (optional)", "text"],
          ["city", "City", "text"],
          ["state", "State", "text"],
          ["pincode", "PIN code", "text"],
          ["country", "Country", "text"],
        ] as const).map(([field, label, type]) => (
          <label key={field} className={field === "address_line1" || field === "address_line2" ? "sm:col-span-2" : ""}>
            <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
            <input
              type={type}
              required={!["address_line2", "landmark"].includes(field)}
              inputMode={field === "mobile" || field === "pincode" ? "numeric" : undefined}
              maxLength={field === "mobile" ? 10 : field === "pincode" ? 6 : undefined}
              value={form[field] ?? ""}
              onChange={(event) => {
                let value = event.target.value;
                if (field === "mobile") value = value.replace(/\D/g, "").slice(0, 10);
                if (field === "pincode") value = value.replace(/\D/g, "").slice(0, 6);
                updateField(field, value);
              }}
              className="w-full rounded-button border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            />
          </label>
        ))}
        <label>
          <span className="mb-1.5 block text-sm font-medium text-foreground">Address type</span>
          <select
            value={form.address_type}
            onChange={(event) => updateField("address_type", event.target.value as AddressType)}
            className="w-full rounded-button border border-border bg-background px-3 py-2.5 text-sm"
          >
            <option value="home">Home</option>
            <option value="work">Work</option>
            <option value="other">Other</option>
          </select>
        </label>
        {!isEditing && (
          <label className="flex items-center gap-2 self-end pb-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              checked={form.is_default ?? false}
              onChange={(event) => updateField("is_default", event.target.checked)}
            />
            Make this my default address
          </label>
        )}
        <div className="flex gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : isEditing ? "Save Changes" : "Save Address"}
          </button>
          <Link to="/account/addresses" className="rounded-button border border-border px-5 py-2.5 text-sm font-semibold">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default AddressForm;
