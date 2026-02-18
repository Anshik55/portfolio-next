// ─── loading.js: Root loading state ─────────────────────────────────────────
// Next.js shows this while the root page is loading.
// Runs as a Server Component — no client JS needed.

export default function RootLoading() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#06060f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        fontFamily: "monospace",
        fontSize: "14px",
        color: "#00f5ff",
        letterSpacing: "6px",
        textTransform: "uppercase",
        animation: "blink 1.5s ease-in-out infinite",
      }}>
        INITIALIZING...
      </div>
    </div>
  );
}
