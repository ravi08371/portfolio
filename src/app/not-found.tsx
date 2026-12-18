import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="font-mono text-sm text-zinc-400">404 · route not found</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight text-zinc-900 sm:text-6xl">
        This page didn&apos;t <span className="font-serif font-normal italic text-gradient">ship.</span>
      </h1>
      <p className="mt-4 text-lg text-zinc-600">It may have moved, or it never existed.</p>
      <Link href="/" className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700">
        Back home
      </Link>
    </section>
  );
}
