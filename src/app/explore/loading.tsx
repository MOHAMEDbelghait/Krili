export default function ExploreLoading() {
  return (
    <div className="min-h-full flex flex-col bg-background">
      <div className="px-4 py-6 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 animate-pulse">
            <div className="h-12 w-48 rounded-full bg-surface-muted" />
            <div className="h-12 w-32 rounded-full bg-surface-muted" />
          </div>
        </div>
      </div>
      <div className="px-4 py-6 lg:px-8 bg-surface-soft border-y border-border-soft">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 animate-pulse">
            <div className="h-10 w-40 rounded-full bg-surface-muted" />
            <div className="h-10 w-48 rounded-full bg-surface-muted" />
          </div>
        </div>
      </div>
      <div className="px-4 py-10 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex flex-col rounded-xl border border-border bg-surface overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-surface-soft" />
                <div className="p-4">
                  <div className="h-4 w-24 rounded-full bg-surface-muted mb-2" />
                  <div className="h-4 w-16 rounded-full bg-surface-muted mb-2" />
                  <div className="h-4 w-12 rounded-full bg-surface-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
