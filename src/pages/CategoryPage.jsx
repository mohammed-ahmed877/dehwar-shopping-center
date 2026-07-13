import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/LoadingSkeleton";
import { categories } from "../data/products";
import { fetchProducts } from "../services/productService";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState(null);
  const [sort, setSort] = useState("default");

  useEffect(() => {
    setProducts(null);
    fetchProducts().then(setProducts);
  }, [categoryId]);

  const category = categories.find((c) => c.id === categoryId);

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = products.filter((p) => p.category === categoryId);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [products, categoryId, sort]);

  return (
    <div className="container page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Category</span>
          <h2>{category ? `${category.icon} ${category.name}` : "Products"}</h2>
        </div>
        <select
          className="field"
          style={{ margin: 0, padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg-elevated)", color: "var(--text-primary)" }}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {products === null ? (
        <ProductGridSkeleton />
      ) : filtered.length === 0 ? (
        <p>No products in this category yet — check back soon.</p>
      ) : (
        <div className="grid grid-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
