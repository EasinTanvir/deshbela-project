export default function TextPane({ id, label, value, placeholder, readOnly = false, onChange, actions }) {
  return (
    <div className="flex flex-col">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-serif text-lg font-bold text-ink">
          {label}
        </label>
        <div className="flex gap-2">{actions}</div>
      </div>
      <textarea
        id={id}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={onChange}
        spellCheck={false}
        className={`h-72 w-full resize-y border border-line p-3 text-base leading-7 text-ink outline-none focus:border-ink ${readOnly ? "bg-surface" : "bg-paper"}`}
      />
      <p className="mt-1 text-xs text-muted">{value.length} characters</p>
    </div>
  );
}
