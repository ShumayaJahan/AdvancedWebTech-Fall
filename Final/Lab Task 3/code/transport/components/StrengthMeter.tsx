import { passwordStrength } from "../validate";

const barClasses = {
  weak: "w-1/3 bg-red-500",
  medium: "w-2/3 bg-yellow-400",
  strong: "w-full bg-green-500",
};

const labelClasses = {
  weak: "text-red-600",
  medium: "text-yellow-600",
  strong: "text-green-600",
};

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;
  const strength = passwordStrength(password);

  return (
    <div className="mt-1">
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        <div className={["h-1.5 rounded-full transition-all", barClasses[strength]].join(" ")} />
      </div>
      <p className={["mt-1 text-xs capitalize", labelClasses[strength]].join(" ")}>{strength}</p>
    </div>
  );
}
