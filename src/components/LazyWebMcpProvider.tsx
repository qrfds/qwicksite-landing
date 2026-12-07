"use client";

import dynamic from "next/dynamic";

// WebMCP tools are only read by AI agents after the page loads, and the provider renders nothing,
// so keep it (and the pricing-plans logic it pulls in) out of the initial bundle and hydration.
const WebMcpProvider = dynamic(() => import("@/components/WebMcpProvider"), {
  ssr: false,
});

export default function LazyWebMcpProvider() {
  return <WebMcpProvider />;
}
