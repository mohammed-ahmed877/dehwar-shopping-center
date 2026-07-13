export default function RatingStars({ rating = 0, reviews }) {
  const full = Math.round(rating);
  return (
    <div className="flex gap-8" style={{ alignItems: "center", margin: "6px 0" }}>
      <span aria-hidden="true" style={{ color: "var(--accent-3)", fontSize: "0.85rem", letterSpacing: "1px" }}>
        {"★".repeat(full)}
        {"☆".repeat(5 - full)}
      </span>
      <span className="muted" style={{ fontSize: "0.78rem" }}>
        {rating?.toFixed(1)} {reviews ? `(${reviews})` : ""}
      </span>
    </div>
  );
}
