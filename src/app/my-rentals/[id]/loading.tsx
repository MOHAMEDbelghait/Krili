export default function MyRentalsIdLoading() {
  return (
    <div className="min-h-full flex flex-col bg-background">
      <div className="px-4 py-8 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-6">
            <div className="h-8 w-64 rounded-full bg-surface-muted animate-pulse" />
            <div className="h-4 w-32 rounded-full bg-surface-muted animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <div className="h-48 rounded-xl border border-border bg-surface-soft animate-pulse" />
              <div className="space-y-4">
                <div className="h-4 w-40 rounded-full bg-surface-muted animate-pulse mb-2" />
                <div className="h-4 w-20 rounded-full bg-surface-muted animate-pulse" />
                <div className="h-4 w-64 rounded-full bg-surface-muted animate-pulse mb-4" />
                <div className="h-4 w-48 rounded-full bg-surface-muted animate-pulse" />
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="h-24 rounded-xl border border-border bg-surface-soft animate-pulse" />
              <div className="mt-4 space-y-3">
                <div className="h-8 w-24 rounded-full bg-surface-muted animate-pulse" />
                <div className="h-4 w-32 rounded-full bg-surface-muted animate-pulse" />
                <div className="h-4 w-24 rounded-full bg-surface-muted animate-pulse" />
                <button className="h-12 w-full rounded-lg border border-border bg-surface animate-pulse" disabled />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
