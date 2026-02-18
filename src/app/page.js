// ─── Server Component: The homepage shell ──────────────────────────────────────
// This file is a Server Component by default (no "use client" directive).
// It renders on the server and delegates interactivity to the client-side
// AppContent component. This is a core Next.js architectural pattern.

import AppContent from "@/components/AppContent";

export default function Home() {
  return <AppContent />;
}
