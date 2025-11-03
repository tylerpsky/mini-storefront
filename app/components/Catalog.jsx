'use client';

import { useState, useEffect } from "react";
import ProductList from "./ProductList";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import CartSummary from "./CartSummary";
import StatusMessage from "./StatusMessage";

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [cart, setCart] = useState([]);
  const [status, setStatus] = useState("loading");

useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setProducts(data);
        setStatus("ready");
      } catch (err) {
        setStatus("error");
      }
    }
    loadProducts();
}, []);

useEffect(() => {
    if (status !== "ready") return;
    let result = [...products];
    if (category !== "All") result = result.filter(p => p.category === category);
    if (maxPrice) result = result.filter(p => p.price <= maxPrice);
    setFiltered(result);
}, [products, category, maxPrice, status]);

useEffect(() => {
    if (status !== "ready") return;
    const interval = setInterval(() => {
      setProducts(prev =>
        prev.map(p => ({
          ...p,
          stock: Math.max(0, p.stock + (Math.random() > 0.5 ? -1 : 0)),
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
}, [status]);

const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
};

  const decrementItem = (id) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter(item => item.qty > 0)
    );
};

const resetCart = () => setCart([]);

  if (status === "loading") return <StatusMessage type="loading" />;
  if (status === "error") return <StatusMessage type="error" />;
  if (filtered.length === 0) return <StatusMessage type="empty" />;

return (
    <section className="space-y-6">
      <div className="flex flex-wrap gap-4 justify-center">
        <CategoryFilter value={category} onChange={setCategory} />
        <PriceFilter value={maxPrice} onChange={setMaxPrice} />
      </div>

      <ProductList products={filtered} addToCart={addToCart} />

      <CartSummary cart={cart} onDecrement={decrementItem} onReset={resetCart} />
    </section>
  );
}