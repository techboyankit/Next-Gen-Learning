import { Suspense } from "react";
import BentoGrid from "@/components/dashboard/BentoGrid"; 

export default async function DashboardPage() {
  const courses = [];

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Suspense fallback={<div>Loading...</div>}>
        <BentoGrid courses={courses} />
      </Suspense>
    </main>
  );
}