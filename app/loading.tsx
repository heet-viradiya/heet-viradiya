export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground">
      <div className="relative flex flex-col items-center">
        <div className="font-serif text-3xl tracking-[-0.08em]">
          HV<span className="text-[var(--accent)]">.</span>
        </div>
        <div className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
          <span>Loading</span>
        </div>
      </div>
    </div>
  )
}
