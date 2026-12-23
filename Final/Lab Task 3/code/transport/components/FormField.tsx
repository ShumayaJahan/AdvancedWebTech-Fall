type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  children?: React.ReactNode;
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  touched,
  placeholder,
  onChange,
  onBlur,
  children,
}: FormFieldProps) {
  const showError = touched && error;
  const borderClass = showError
    ? "border-red-500 focus:ring-red-500"
    : touched
      ? "border-green-500 focus:ring-blue-500"
      : "border-gray-300 focus:ring-blue-500";

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          className={["w-full rounded-lg border px-3 py-2 outline-none focus:ring-2", borderClass].join(" ")}
        />
        {children}
      </div>
      {showError && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
