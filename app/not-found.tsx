import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-lav px-5 text-center">
      <div><p className="font-script text-6xl text-violet">404</p>
        <h1 className="mt-2 text-2xl font-semibold">That page doesn’t exist.</h1>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-violet px-6 font-medium text-white hover:bg-violet-ink">Back to the portfolio</Link></div>
    </main>
  );
}
