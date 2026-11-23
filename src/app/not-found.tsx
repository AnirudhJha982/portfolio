import Link from "next/link";
import { ArrowLeft, Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#05070d] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center mx-auto text-blue-400">
          <Terminal className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            HTTP 404 — Page Not Found
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            System Route Missing
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            The page or asset you requested does not exist in this environment.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

