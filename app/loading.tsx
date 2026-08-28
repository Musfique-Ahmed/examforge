export default function Loading() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        <div
          className="h-2 w-2 rounded-full bg-primary animate-pulse"
          style={{ animationDelay: "0.15s" }}
        />
        <div
          className="h-2 w-2 rounded-full bg-primary animate-pulse"
          style={{ animationDelay: "0.3s" }}
        />
        <span className="ml-2 text-sm text-muted-foreground">Loading...</span>
      </div>
    </div>
  );
}