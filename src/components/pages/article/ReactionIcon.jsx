const FACE = <circle cx="12" cy="12" r="9" />;

const ICONS = {
  LIKE: (
    <path d="M7 10v11H3V10h4Zm0 0 4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.4 7A2 2 0 0 1 17.6 21H7" />
  ),
  LOVE: <path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20Z" />,
  SAD: (
    <>
      {FACE}
      <path d="M8.5 16.5a5 5 0 0 1 7 0M9 10h.01M15 10h.01" />
    </>
  ),
  ANGRY: (
    <>
      {FACE}
      <path d="M8.5 16.5a5 5 0 0 1 7 0M7.5 8.5 10 10M16.5 8.5 14 10" />
    </>
  ),
};

export default function ReactionIcon({ type }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[type]}
    </svg>
  );
}
