import { useState, useEffect } from "react";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";
import { Contact, DEPARTMENTS, getDepartmentName } from "../types";

type FormData = {
  name: string;
  phone: string;
  departmentId: number;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

interface Props {
  contact: Contact | null;
  isTablet: boolean;
  onSave: (data: Omit<Contact, "id"> & { id?: number }) => void;
  onCancel: () => void;
}

function validate(form: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Name is required.";
  } else if (form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[\d\s\-()+]{6,20}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number (digits, spaces, and dashes only).";
  }

  if (!form.street.trim()) errors.street = "Street address is required.";
  if (!form.city.trim()) errors.city = "City is required.";
  if (!form.state.trim()) errors.state = "State is required.";

  if (!form.zip.trim()) {
    errors.zip = "Postcode is required.";
  } else if (!/^\d{4}$/.test(form.zip.trim())) {
    errors.zip = "Enter a valid 4-digit postcode (e.g. 2000).";
  }

  if (!form.country.trim()) errors.country = "Country is required.";

  return errors;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-bold uppercase tracking-widest text-[#7a4a52]">{label}</label>
      {children}
      {error && (
        <div className="flex items-start gap-1.5 mt-0.5">
          <AlertCircle size={12} className="text-[#b8213a] mt-0.5 flex-shrink-0" />
          <p className="text-[12px] text-[#b8213a] leading-snug">{error}</p>
        </div>
      )}
    </div>
  );
}

const inputClass = (hasError: boolean) =>
  `w-full bg-[#fdf0f2] rounded-xl px-3.5 py-2.5 text-[14px] text-[#1a0a0d] outline-none border transition-colors placeholder-[#d4a0aa] ${
    hasError
      ? "border-[#b8213a] bg-[#fff5f6]"
      : "border-[rgba(184,33,58,0.15)] focus:border-[rgba(184,33,58,0.5)] focus:bg-white"
  }`;

export function ContactForm({ contact, isTablet, onSave, onCancel }: Props) {
  const isEdit = contact !== null;

  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    departmentId: 0,
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "Australia",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name,
        phone: contact.phone,
        departmentId: contact.departmentId,
        street: contact.street,
        city: contact.city,
        state: contact.state,
        zip: contact.zip,
        country: contact.country,
      });
    } else {
      setForm({ name: "", phone: "", departmentId: 0, street: "", city: "", state: "", zip: "", country: "Australia" });
    }
    setErrors({});
    setTouched(false);
  }, [contact]);

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = field === "departmentId" ? Number(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched) {
      const newForm = { ...form, [field]: value };
      setErrors(validate(newForm as FormData));
    }
  };

  const handleSubmit = async () => {
    setTouched(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    await new Promise((r) => setTimeout(r, 350));
    setSaving(false);

    onSave(isEdit ? { ...form, id: contact!.id } : form);
  };

  const errorCount = Object.keys(validate(form)).length;

  return (
    <div className={`flex flex-col h-full bg-[#f8f5f5] ${!isTablet ? "overflow-y-auto scrollbar-hide" : ""}`}>
      {/* Header */}
      <div className={`bg-[#b8213a] flex-shrink-0 ${isTablet ? "px-6 pt-6 pb-5" : "px-5 pt-12 pb-5"}`}>
        {!isTablet && (
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 text-[rgba(255,255,255,0.75)] text-[13px] mb-3 active:opacity-70 transition-opacity"
          >
            <ArrowLeft size={16} />
            Cancel
          </button>
        )}
        {isTablet && (
          <p className="text-[11px] font-semibold tracking-[0.15em] text-[rgba(255,255,255,0.6)] uppercase mb-3">
            {isEdit ? "Edit Profile" : "New Contact"}
          </p>
        )}
        <h1 className="text-[22px] font-bold text-white tracking-tight">
          {isEdit ? `Edit ${contact!.name.split(" ")[0]}` : "Add Contact"}
        </h1>
        <p className="text-[13px] text-[rgba(255,255,255,0.65)] mt-0.5">
          {isEdit ? "Update the details below" : "Fill in the details to add a new staff member"}
        </p>
      </div>

      {/* Form body */}
      <div className={`flex flex-col gap-5 p-4 ${isTablet ? "overflow-y-auto scrollbar-hide flex-1" : ""}`}>
        {/* Validation summary — only shown after first submit attempt */}
        {touched && errorCount > 0 && (
          <div className="flex items-start gap-3 bg-[#fff5f6] border border-[rgba(184,33,58,0.25)] rounded-2xl p-4">
            <AlertCircle size={18} className="text-[#b8213a] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[13px] font-semibold text-[#b8213a]">Please fix {errorCount} {errorCount === 1 ? "error" : "errors"} before saving.</p>
              <p className="text-[12px] text-[#7a4a52] mt-0.5">Check the highlighted fields below.</p>
            </div>
          </div>
        )}

        {/* Personal Information section */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a4a52] mb-3 px-1">
            Personal Information
          </p>
          <div className="bg-white rounded-2xl border border-[rgba(184,33,58,0.08)] shadow-sm p-4 flex flex-col gap-4">
            <Field label="Full Name" error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={set("name")}
                placeholder="e.g. Jane Smith"
                className={inputClass(!!errors.name)}
                autoComplete="name"
              />
            </Field>

            <Field label="Phone Number" error={errors.phone}>
              <input
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="e.g. 02 9988 1234"
                className={inputClass(!!errors.phone)}
                autoComplete="tel"
              />
            </Field>

            <Field label="Department" error={errors.departmentId as string}>
              <select
                value={form.departmentId}
                onChange={set("departmentId")}
                className={`${inputClass(false)} appearance-none cursor-pointer`}
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>

        {/* Address section */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7a4a52] mb-3 px-1">
            Address
          </p>
          <div className="bg-white rounded-2xl border border-[rgba(184,33,58,0.08)] shadow-sm p-4 flex flex-col gap-4">
            <Field label="Street" error={errors.street}>
              <input
                type="text"
                value={form.street}
                onChange={set("street")}
                placeholder="e.g. 1 Code Lane"
                className={inputClass(!!errors.street)}
                autoComplete="street-address"
              />
            </Field>

            <div className={isTablet ? "grid grid-cols-2 gap-4" : "flex flex-col gap-4"}>
              <Field label="City" error={errors.city}>
                <input
                  type="text"
                  value={form.city}
                  onChange={set("city")}
                  placeholder="e.g. Sydney"
                  className={inputClass(!!errors.city)}
                  autoComplete="address-level2"
                />
              </Field>

              <Field label="State" error={errors.state}>
                <input
                  type="text"
                  value={form.state}
                  onChange={set("state")}
                  placeholder="e.g. NSW"
                  className={inputClass(!!errors.state)}
                  autoComplete="address-level1"
                />
              </Field>
            </div>

            <div className={isTablet ? "grid grid-cols-2 gap-4" : "flex flex-col gap-4"}>
              <Field label="Postcode" error={errors.zip}>
                <input
                  type="text"
                  value={form.zip}
                  onChange={set("zip")}
                  placeholder="e.g. 2000"
                  className={inputClass(!!errors.zip)}
                  autoComplete="postal-code"
                  maxLength={4}
                />
              </Field>

              <Field label="Country" error={errors.country}>
                <input
                  type="text"
                  value={form.country}
                  onChange={set("country")}
                  placeholder="e.g. Australia"
                  className={inputClass(!!errors.country)}
                  autoComplete="country-name"
                />
              </Field>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 pb-4">
          {isTablet && (
            <button
              onClick={onCancel}
              className="flex-1 py-3.5 rounded-2xl border border-[rgba(184,33,58,0.2)] text-[#7a4a52] font-semibold text-[15px] active:bg-[#fdf0f2] transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 py-3.5 rounded-2xl bg-[#b8213a] text-white font-semibold text-[15px] active:bg-[#96182f] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Saving…
              </>
            ) : (
              <>
                <Save size={15} strokeWidth={2.5} />
                {isEdit ? "Save Changes" : "Add Contact"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
