"use client";

import dynamic from "next/dynamic";

const Terminal = dynamic(() => import("@/components/terminal"), {
  ssr: false,
});

export default function WorkspacePage() {
  return (
    <main className="h-full w-full overflow-hidden">
      <Terminal projectCodeName="next-typescript-test" />
    </main>
  );
}