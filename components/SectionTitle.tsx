export default function SectionTitle({ id, children, sub }: { id?: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span aria-hidden className="text-4xl sm:text-5xl">🎮</span>
      <div>
        <h2 id={id} className="text-3xl font-semibold text-violet-ink sm:text-4xl">{children}</h2>
        {sub && <p className="mt-1 text-sm text-ink/70">{sub}</p>}
      </div>
    </div>
  );
}
