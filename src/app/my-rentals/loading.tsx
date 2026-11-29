export default function MyRentalsLoading() {
  return (
    <div className="min-h-full flex flex-col bg-background">
      <div className="px-4 py-8 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            <div className="h-8 w-48 rounded-full bg-surface-muted animate-pulse" />
            <div className="h-4 w-32 rounded-full bg-surface-muted animate-pulse" />
          </div>
          <div className="mt-6 space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-3 rounded-lg border border-border bg-surface animate-pulse"
              >
                <div className="h-12 w-12 rounded-full bg-surface-muted" />
                <div className="flex-1 space-y-1">
                  <div className="h-4 w-48 rounded-full bg-surface-muted" />
                  <div className="h-4 w-24 rounded-full bg-surface-muted" />
                </div>
                <div className="h-4 w-20 rounded-full bg-surface-muted" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
