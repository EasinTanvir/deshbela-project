export default function FormPanel({ title, description, action, children }) {
  return (
    <section className="rounded-xl border border-line bg-paper">
      <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
        </div>
        {action}
      </div>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  );
}
