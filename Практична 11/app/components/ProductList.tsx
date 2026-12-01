"use client";

import { useState } from "react";
import Image from "next/image";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
};

export default function ProductList({
  products,
}: {
  products: Product[];
}) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <input
        type="text"
        placeholder="Пошук товарів..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        style={{
          width: "100%",
          padding: 12,
          marginBottom: 25,
          border: "1px solid #ccc",
          borderRadius: 8,
        }}
      />

      <p style={{ marginBottom: 15 }}>
        Знайдено товарів: {filteredProducts.length}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: 20,
        }}
      >
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            style={{
              background: "white",
              padding: 18,
              borderRadius: 12,
              boxShadow: "0 2px 8px #0001",
            }}
          >
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={300}
              height={170}
              unoptimized
              style={{
                width: "100%",
                height: 170,
                objectFit: "contain",
              }}
            />

            <h3>{product.title}</h3>

            <p style={{ color: "#64748b", fontSize: 14 }}>
              {product.category}
            </p>

            <p style={{ marginTop: 10 }}>
              {product.description.slice(0, 90)}...
            </p>

            <strong style={{ display: "block", marginTop: 12 }}>
              ${product.price}
            </strong>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>Товарів не знайдено.</p>
      )}
    </section>
  );
}
