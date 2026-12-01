"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section>
      <h1>Помилка завантаження</h1>
      <p>Не вдалося отримати товари з сервера.</p>
      <p>{error.message}</p>
      <button
        onClick={() => reset()}
        style={{
          marginTop: 15,
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: 0,
          borderRadius: 8,
        }}
      >
        Спробувати ще раз
      </button>
    </section>
  );
}
