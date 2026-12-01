import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1>Ласкаво просимо до Shop IT-31!</h1>
      <p>
        Це навчальний інтернет-магазин, створений за допомогою Next.js
        та App Router.
      </p>
      <p>
        Переглядайте каталог товарів, шукайте потрібні товари
        та оформлюйте замовлення.
      </p>
      <br />
      <Link href="/catalog">
        <button style={{
          background: "#2563eb",
          color: "white",
          border: 0,
          padding: "12px 22px",
          borderRadius: 8
        }}>
          Перейти до каталогу
        </button>
      </Link>
    </section>
  );
}
