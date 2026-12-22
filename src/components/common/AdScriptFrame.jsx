export default function AdScriptFrame({ code, title }) {
  const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;height:100%;overflow:hidden}</style></head><body>${code}</body></html>`;

  return (
    <iframe
      title={title}
      srcDoc={page}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      loading="lazy"
      className="absolute inset-0 h-full w-full border-0"
    />
  );
}
