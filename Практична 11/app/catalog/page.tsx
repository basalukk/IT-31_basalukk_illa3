import ProductList from "../components/ProductList";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
};

export default async function CatalogPage() {
  const response = await fetch("https://dummyjson.com/products?limit=20", {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Не вдалося завантажити товари");
  }

  const data: { products: Product[] } = await response.json();

  return (
    <section>
      <h1>Каталог товарів</h1>
      <p style={{ marginBottom: 20 }}>
        Переглядайте товари нашого магазину та знаходьте потрібні за назвою.
      </p>
      <ProductList products={data.products} />
    </section>
  );
}
