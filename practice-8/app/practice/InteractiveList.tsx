"use client";

import { useState } from "react";
import type { Book } from "./page";

export default function InteractiveList({ items }: { items: Book[] }) {
  const [query, setQuery] = useState("");
  const [onlyFantasy, setOnlyFantasy] = useState(false);

  const filteredBooks = items.filter((book) => {
    const matchesTitle = book.title
      .toLowerCase()
      .includes(query.toLowerCase());

    const matchesGenre = !onlyFantasy || book.genre === "Фантастика";

    return matchesTitle && matchesGenre;
  });

  return (
    <section>
      <h2>Каталог книг</h2>

      <input
        type="text"
        placeholder="Введіть назву книги..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          marginBottom: "15px",
          border: "1px solid #888",
          borderRadius: "8px",
          fontSize: "16px",
        }}
      />

      <div style={{ marginBottom: "20px" }}>
        <label>
          <input
            type="checkbox"
            checked={onlyFantasy}
            onChange={(event) => setOnlyFantasy(event.target.checked)}
          />
          {" "}Лише фантастика
        </label>
      </div>

      <p>Знайдено книг: {filteredBooks.length}</p>

      {filteredBooks.length === 0 ? (
        <p>Нічого не знайдено</p>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              style={{
                padding: "16px",
                border: "1px solid #888",
                borderRadius: "10px",
              }}
            >
              <h3>{book.title}</h3>
              <p>Автор: {book.author}</p>
              <p>Жанр: {book.genre}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
