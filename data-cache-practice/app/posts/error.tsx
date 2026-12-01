"use client";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>Помилка завантаження</h1>
      <p>Не вдалося отримати публікації.</p>
      <button
        onClick={() => reset()}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Спробувати ще раз
      </button>
    </main>
  );
}
