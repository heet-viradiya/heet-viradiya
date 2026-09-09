export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground">
      <div className="relative flex flex-col items-center">
        <div className="editorial-logo text-3xl font-serif tracking-tight">
          HV<span>.</span>
        </div>
        <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="status-pulse" />
          <span>Loading</span>
        </div>
      </div>
    </div>
  )
}
