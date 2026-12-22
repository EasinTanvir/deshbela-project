export default function FormField({ id, label, error, action, children }) {
  const labelElement = (
    <label htmlFor={id} className={`block text-sm font-semibold text-ink ${action ? "" : "mb-1"}`}>
      {label}
    </label>
  );

  return (
    <div>
      {action ? (
        <div className="mb-1.5 flex items-end justify-between gap-3">
          {labelElement}
          {action}
        </div>
      ) : (
        labelElement
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
