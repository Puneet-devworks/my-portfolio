import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0f17] px-4 text-center text-slate-100">
      <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
        404 // ROUTE NOT FOUND
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white">Page not found</h1>
      <p className="mt-2 text-sm text-slate-400">
        The requested route does not exist on this portfolio.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
      >
        Return Home
      </Link>
    </div>
  );
}
