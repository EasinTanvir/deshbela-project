export default function FormActionBar({ children }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 -mb-4 mt-8 rounded-b-2xl border-t border-line bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:-mb-6 sm:px-6 lg:-mx-8 lg:-mb-8 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 pr-16">{children}</div>
    </div>
  );
}
