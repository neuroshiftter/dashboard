"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    if (mode === "register") {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Registratie mislukt");
        setLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) {
      setError("Inloggen mislukt");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">100K Brein Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600">Login om te focussen op je 100K doel.</p>

        <div className="mt-5 flex gap-2">
          <button onClick={() => setMode("login")} className={`rounded-lg px-3 py-2 text-sm ${mode === "login" ? "bg-slate-900 text-white" : "bg-slate-100"}`}>Login</button>
          <button onClick={() => setMode("register")} className={`rounded-lg px-3 py-2 text-sm ${mode === "register" ? "bg-slate-900 text-white" : "bg-slate-100"}`}>Account maken</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && <input name="name" placeholder="Naam" className="w-full rounded-lg border border-slate-300 px-3 py-2" required />}
          <input name="email" type="email" placeholder="Email" className="w-full rounded-lg border border-slate-300 px-3 py-2" required />
          <input name="password" type="password" placeholder="Wachtwoord" className="w-full rounded-lg border border-slate-300 px-3 py-2" required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button disabled={loading} className="w-full rounded-lg bg-teal-600 px-3 py-2 font-medium text-white hover:bg-teal-700 disabled:opacity-60">
            {loading ? "Bezig..." : mode === "login" ? "Inloggen" : "Registreren en starten"}
          </button>
        </form>
      </div>
    </main>
  );
}
