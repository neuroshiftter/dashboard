import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");

  const profile = await prisma.profile.findUnique({ where: { userId: session.user.id } });
  const current = profile?.currentRevenueMonthly ?? 10000;
  const target = profile?.targetRevenueMonthly ?? 100000;
  const gap = Math.max(target - current, 0);
  const progress = Math.round((current / target) * 100);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[256px_1fr]">
        <Sidebar />
        <section className="space-y-6">
          <header className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900">Welkom, {session.user.name}</h1>
                <p className="text-sm text-slate-600">Jouw 10K → 100K command center (MVP)</p>
              </div>
            </div>
          </header>

          <div className="grid gap-4 md:grid-cols-4">
            <Card title="Maandomzet nu" value={`€${current.toLocaleString("nl-NL")}`} />
            <Card title="Doel omzet" value={`€${target.toLocaleString("nl-NL")}`} />
            <Card title="Gap naar 100K" value={`€${gap.toLocaleString("nl-NL")}`} />
            <Card title="Voortgang" value={`${progress}%`} />
          </div>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-lg font-semibold">100K Progress Tracker</h2>
              <span className="text-sm text-slate-600">MVP preview</span>
            </div>
            <div className="h-4 rounded-full bg-slate-200">
              <div className="h-4 rounded-full bg-teal-500" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
            <p className="mt-3 text-sm text-slate-600">Nog €{gap.toLocaleString("nl-NL")} te gaan naar je maanddoel.</p>
          </section>
        </section>
      </div>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    </article>
  );
}
