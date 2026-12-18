import Link from "next/link";
import { Chai, StickerFace } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
      <Chai className="w-32 animate-bob" />
      <p className="mt-8 font-mono text-sm tracking-[0.25em] text-zinc-500 uppercase">Error 404 · route not found</p>
      <h1 className="mt-4 font-display text-5xl leading-[0.95] font-black uppercase sm:text-7xl">This page didn&apos;t ship.</h1>
      <p className="mt-5 text-lg text-zinc-500">It may have moved, or it never existed. Chai checked twice.</p>
      <Link href="/" className="group mt-10 inline-block">
        <StickerFace variant="hire" innerClassName="font-display text-lg font-extrabold uppercase [text-shadow:2px_2px_0_#111214]">
          Take me home
        </StickerFace>
      </Link>
    </section>
  );
}
