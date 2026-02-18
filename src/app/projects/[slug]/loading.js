// ─── loading.js: Skeleton loader for /projects/[slug] ───────────────────────
// Next.js automatically shows this while the page is loading (Suspense boundary).
// No "use client" needed — works as a Server Component.

export default function ProjectLoading() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#06060f",
      padding: "140px 5% 100px",
      maxWidth: "900px",
      margin: "0 auto",
    }}>
      {/* Back button skeleton */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "20px 5%",
        background: "linear-gradient(180deg, #06060f 0%, transparent 100%)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #ffffff11",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div className="skeleton" style={{ width: "64px", height: "28px", background: "#ffffff11" }} />
        <div className="skeleton" style={{ width: "140px", height: "36px", background: "#ffffff11" }} />
      </div>

      {/* Title skeleton */}
      <div style={{ marginBottom: "48px" }}>
        <div className="skeleton" style={{ width: "120px", height: "16px", background: "#00f5ff22", marginBottom: "16px", borderRadius: "2px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "16px" }}>
          <div className="skeleton" style={{ width: "48px", height: "48px", background: "#ffffff11", borderRadius: "8px" }} />
          <div className="skeleton" style={{ width: "300px", height: "40px", background: "#ffffff11", borderRadius: "2px" }} />
        </div>
        <div className="skeleton" style={{ width: "180px", height: "28px", background: "#ffffff08", borderRadius: "2px" }} />
      </div>

      {/* Content skeleton */}
      <div style={{
        padding: "40px",
        border: "1px solid #ffffff11",
        background: "linear-gradient(135deg, #0d0d1a, #0a0a0f)",
        marginBottom: "40px",
      }}>
        {[100, 85, 90, 70, 80].map((w, i) => (
          <div key={i} className="skeleton" style={{
            width: `${w}%`, height: "16px", background: "#ffffff0a",
            marginBottom: "14px", borderRadius: "2px",
          }} />
        ))}
      </div>

      {/* Highlights skeleton */}
      <div style={{ marginBottom: "40px" }}>
        <div className="skeleton" style={{ width: "160px", height: "14px", background: "#00f5ff22", marginBottom: "20px", borderRadius: "2px" }} />
        {[1, 2, 3].map(i => (
          <div key={i} className="skeleton" style={{
            width: "100%", height: "52px", background: "#ffffff08",
            marginBottom: "12px", borderRadius: "2px",
          }} />
        ))}
      </div>
    </div>
  );
}
