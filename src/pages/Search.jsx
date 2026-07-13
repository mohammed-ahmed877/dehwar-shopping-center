import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/LoadingSkeleton";
import { fetchProducts } from "../services/productService";

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase().trim();
  const [products, setProducts] = useState(null);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const results = useMemo(() => {
    if (!products) return [];
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q.replace(/ /g, "-")) ||
        p.category.replace("-", " ").toLowerCase().includes(q)
    );
  }, [products, q]);

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Search</span>
          <h2>{q ? `Results for "${q}"` : "All Products"}</h2>
        </div>
        <p className="muted">{results.length} product{results.length !== 1 ? "s" : ""} found</p>
      </div>

      {products === null ? (
        <ProductGridSkeleton />
      ) : results.length === 0 ? (
        <p>No products matched your search. Try a different keyword or category.</p>
      ) : (
        <div className="grid grid-4">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
