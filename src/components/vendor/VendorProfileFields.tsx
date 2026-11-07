type ProfileField = {
  label: string;
  value: string;
};

type Props = {
  fields: ProfileField[];
};

export function VendorProfileFields({ fields }: Props) {
  return (
    <dl className="mt-8 max-w-xl space-y-4">
      {fields.map((field) => (
        <div key={field.label} className="grid gap-1 min-[850px]:grid-cols-[9rem_minmax(0,1fr)] min-[850px]:gap-6">
          <dt className="ds-chrome ds-chrome-on-paper">{field.label}</dt>
          <dd className="ds-paragraph">{field.value}</dd>
        </div>
      ))}
    </dl>
  );
}
