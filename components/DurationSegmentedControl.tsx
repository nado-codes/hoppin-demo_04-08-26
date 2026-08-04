const OPTIONS: { value: 1 | 3 | 6; label: string }[] = [
  { value: 1, label: "1 month" },
  { value: 3, label: "3 months" },
  { value: 6, label: "6 months" },
];

export default function DurationSegmentedControl({
  defaultValue = 1,
}: {
  defaultValue?: 1 | 3 | 6;
}) {
  return (
    <fieldset className="grid grid-cols-3 gap-1 rounded-lg bg-neutral-100 p-1">
      <legend className="sr-only">Stay length</legend>
      {OPTIONS.map((option) => (
        <label key={option.value} className="cursor-pointer">
          <input
            type="radio"
            name="duration"
            value={option.value}
            defaultChecked={option.value === defaultValue}
            className="peer sr-only"
          />
          <span className="block rounded-md py-2 text-center text-sm font-medium text-neutral-600 peer-checked:bg-white peer-checked:text-neutral-900 peer-checked:shadow">
            {option.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
