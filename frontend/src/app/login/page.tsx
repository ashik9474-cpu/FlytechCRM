"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plane, Lock, ShieldCheck, ArrowLeft } from "lucide-react";
import { COMPANY_CONFIG } from "@/lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Please enter your Agent ID / Email and password.");
      return;
    }
    setError("");
    router.push("/b2b/dashboard");
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12 bg-[#F4F7FB]">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-[#081B33] text-white px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#0284C7] flex items-center justify-center">
            <Plane className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-heading text-lg font-bold leading-tight">
              {COMPANY_CONFIG.name} B2B Portal
            </h1>
            <p className="text-[11px] text-amber-300">Authorized Travel Agent &amp; Admin Login</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              Phase 2 UI preview — real JWT &amp; RBAC authentication connects in Phase 3. Enter any credentials to preview the B2B shell.
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Agent Code / Email
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. demo@flytechtravel.example"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2.5 py-1.5">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#0B66A8] hover:bg-[#09548b] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            Sign In to B2B Dashboard
          </button>

          <div className="pt-2 text-center">
            <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0B66A8]">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Portal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
