"use client";

import Link from "next/link";

export default function B2BLoginPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#DFECE1] flex items-center justify-center mx-auto mb-4">
            <span className="text-[#1F3528] font-bold text-xl">P</span>
          </div>
          <h1 className="text-2xl font-bold text-[#141413]">Wholesale Sign In</h1>
          <p className="text-[#888888] text-sm mt-1">Access your Palmyra wholesale account</p>
        </div>

        <form
          className="bg-white border border-[#E7E7E7] rounded-2xl p-8 space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Email</label>
            <input
              type="email"
              required
              className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]"
              placeholder="you@business.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#3D3D3D] mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full border border-[#E7E7E7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#284734]"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-[#3D3D3D] cursor-pointer">
              <input type="checkbox" className="accent-[#284734]" />
              Remember me
            </label>
            <span className="text-[#888888]">Forgot password?</span>
          </div>
          <button
            type="submit"
            className="w-full bg-[#284734] text-white py-3 rounded-full font-semibold hover:bg-[#1F3528] transition-colors mt-2"
          >
            Sign In
          </button>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E7E7E7]" />
            </div>
            <div className="relative flex justify-center text-xs text-[#888888] bg-white px-2">or</div>
          </div>

          <p className="text-center text-sm text-[#888888]">
            Don&apos;t have an account?{" "}
            <Link href="/b2b/register" className="text-[#284734] font-semibold hover:underline">
              Apply here
            </Link>
          </p>
        </form>

        <p className="text-center text-xs text-[#888888] mt-6">
          Authentication will be wired up with Supabase.{" "}
          <Link href="/b2b" className="hover:underline">← Back to wholesale home</Link>
        </p>
      </div>
    </div>
  );
}
