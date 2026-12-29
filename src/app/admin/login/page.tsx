
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const email = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (!email) {
        throw new Error("Admin account setup is pending.");
      }

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) throw loginError;

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      if (!admin) {
        await supabase.auth.signOut();
        throw new Error("Unauthorized admin access.");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#ECE8E3] px-5 py-12">
      <div className="w-full max-w-md">

        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#665552] text-[#ECE8E3]">
            <LockKeyhole size={29} />
          </div>

          <h1 className="text-3xl font-serif text-[#665552]">
            Admin Portal
          </h1>

          <p className="mt-2 text-sm tracking-wide text-[#A78A89]">
            CURATED CRAFTS & CLOTHING
          </p>
        </div>

        <div className="rounded-3xl border border-[#D3A6A5]/60 bg-white/70 p-8 shadow-xl">

          <h2 className="text-2xl font-semibold text-[#665552]">
            Welcome Back
          </h2>

          <p className="mt-2 mb-7 text-sm text-[#A78A89]">
            Enter your admin password to continue.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-[#665552]">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#D3A6A5] bg-[#ECE8E3]/50 px-4">
                <LockKeyhole size={18} className="text-[#A78A89]" />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full bg-transparent py-3.5 text-sm text-[#665552] outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#A78A89]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#B47377] py-3.5 font-medium text-white transition hover:bg-[#665552] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <p className="mt-7 text-center text-xs text-[#A78A89]">
            Authorized administrator access only.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[#A78A89]">
          © 2026 Curated Crafts & Clothing
        </p>

      </div>
    </main>
  );
}
