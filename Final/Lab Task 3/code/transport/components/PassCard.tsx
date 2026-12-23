import { FEE_PER_MONTH, type FormValues } from "../validate";

type PassCardProps = {
  values: FormValues;
  onReset: () => void;
};

export default function PassCard({ values, onReset }: PassCardProps) {
  const months = Number(values.months);
  const total = FEE_PER_MONTH * months;

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-semibold text-green-700">Transport Pass Approved</h2>
      <ul className="space-y-2 text-gray-700">
        <li><span className="font-medium">Name:</span> {values.fullName}</li>
        <li><span className="font-medium">Student ID:</span> {values.studentId}</li>
        <li><span className="font-medium">Route:</span> {values.route}</li>
        <li><span className="font-medium">Pickup Slot:</span> {values.slot}</li>
        <li><span className="font-medium">Months:</span> {months}</li>
      </ul>
      <p className="mt-4 text-2xl font-bold text-gray-900">
        Total Fee: {total} Tk
      </p>
      <p className="text-xs text-gray-500">({FEE_PER_MONTH} Tk × {months} months)</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
