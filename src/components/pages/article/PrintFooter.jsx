export default function PrintFooter({ siteName, url }) {
  return (
    <p className="mt-8 hidden border-t border-line pt-3 text-xs text-muted print:block">
      Read online at {siteName}: {url}
    </p>
  );
}
