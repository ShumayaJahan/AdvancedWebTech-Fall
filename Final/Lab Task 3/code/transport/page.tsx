"use client";

import { useEffect, useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import {
  validate,
  emptyValues,
  ROUTES,
  SLOTS,
  type FormValues,
  type FormErrors,
} from "./validate";

type Touched = Partial<Record<keyof FormValues, boolean>>;

const STORAGE_KEY = "lastTransportPass";

const allTouched: Touched = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirmPassword: true,
  terms: true,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>(validate(emptyValues));
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Bonus: load last application from localStorage on page load
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setSubmitted(JSON.parse(saved));
    }
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    const newValues = { ...values, [name]: newValue };
    setValues(newValues);
    setErrors(validate(newValues));
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setTouched({ ...touched, [e.target.name]: true });
    setErrors(validate(values));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(allTouched);
    const result = validate(values);
    setErrors(result);
    if (Object.keys(result).length === 0) {
      setSubmitted(values);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    }
  }

  function handleReset() {
    setValues(emptyValues);
    setErrors(validate(emptyValues));
    setTouched({});
    setSubmitted(null);
    setShowPassword(false);
    localStorage.removeItem(STORAGE_KEY);
  }

  const errorCount = Object.keys(errors).length;
  const visibleErrorCount = Object.keys(errors).filter(
    (key) => touched[key as keyof FormValues]
  ).length;

  function selectBorder(field: keyof FormValues) {
    if (touched[field] && errors[field]) return "border-red-500 focus:ring-red-500";
    if (touched[field]) return "border-green-500 focus:ring-blue-500";
    return "border-gray-300 focus:ring-blue-500";
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <PassCard values={submitted} onReset={handleReset} />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-lg"
      >
        <h1 className="mb-1 text-2xl font-bold text-gray-800">
          AIUB Transport Pass
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          Apply for a monthly bus pass
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Full Name"
            name="fullName"
            value={values.fullName}
            error={errors.fullName}
            touched={touched.fullName}
            placeholder="Rahim Uddin"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Student ID"
            name="studentId"
            value={values.studentId}
            error={errors.studentId}
            touched={touched.studentId}
            placeholder="23-51234-1"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="AIUB Email"
            name="email"
            type="email"
            value={values.email}
            error={errors.email}
            touched={touched.email}
            placeholder="name@student.aiub.edu"
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <FormField
            label="Mobile"
            name="mobile"
            type="tel"
            value={values.mobile}
            error={errors.mobile}
            touched={touched.mobile}
            placeholder="01712345678"
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="route" className="text-sm font-medium text-gray-700">
              Route
            </label>
            <select
              id="route"
              name="route"
              value={values.route}
              onChange={handleChange}
              onBlur={handleBlur}
              className={["w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2", selectBorder("route")].join(" ")}
            >
              <option value="">-- Select a route --</option>
              {ROUTES.map((route) => (
                <option key={route} value={route}>
                  {route}
                </option>
              ))}
            </select>
            {touched.route && errors.route && (
              <p className="text-xs text-red-600">{errors.route}</p>
            )}
          </div>

          <FormField
            label="Months"
            name="months"
            type="number"
            value={values.months}
            error={errors.months}
            touched={touched.months}
            placeholder="1 - 6"
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="flex flex-col gap-1 md:col-span-2">
            <span className="text-sm font-medium text-gray-700">Pickup Slot</span>
            <div className="flex flex-wrap gap-4">
              {SLOTS.map((slot) => (
                <label key={slot} className="flex items-center gap-2 text-gray-700">
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={values.slot === slot}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {slot}
                </label>
              ))}
            </div>
            {touched.slot && errors.slot && (
              <p className="text-xs text-red-600">{errors.slot}</p>
            )}
          </div>

          <div>
            <FormField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              error={errors.password}
              touched={touched.password}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-2 text-sm text-gray-500 hover:text-gray-800"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </FormField>
            <StrengthMeter password={values.password} />
          </div>

          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            value={values.confirmPassword}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <div className="flex flex-col gap-1 md:col-span-2">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                name="terms"
                checked={values.terms}
                onChange={handleChange}
                onBlur={handleBlur}
                className="h-4 w-4 accent-blue-600"
              />
              I accept the transport rules
            </label>
            {touched.terms && errors.terms && (
              <p className="text-xs text-red-600">{errors.terms}</p>
            )}
          </div>
        </div>

        {visibleErrorCount > 0 && (
          <p className="mt-6 text-sm text-orange-600">
            {visibleErrorCount} {visibleErrorCount === 1 ? "field needs" : "fields need"} attention
          </p>
        )}

        <button
          type="submit"
          disabled={errorCount > 0}
          className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          Apply
        </button>
      </form>
    </main>
  );
}
