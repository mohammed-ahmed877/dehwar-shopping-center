export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton" style={{ height: 340 }} />
      ))}
    </div>
  );
}

export function LineSkeleton({ width = "100%", height = 16 }) {
  return <div className="skeleton" style={{ width, height, borderRadius: 6 }} />;
}
