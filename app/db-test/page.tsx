import prisma from "@/lib/db";

// app/db-test/page.tsx
import { Suspense } from "react";

async function DbCheck() {
  try {
    const result = await prisma.$queryRaw`SELECT 1 as connected`;
    return <div>Database Connected: {JSON.stringify(result)}</div>;
  } catch (error) {
    return <div>Connection Failed: {String(error)}</div>;
  }
}

export default function DbTestPage() {
  return (
    <Suspense fallback={<div>Checking database connection...</div>}>
      <DbCheck />
    </Suspense>
  );
}
