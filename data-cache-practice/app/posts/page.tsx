type Post = {
  id: number;
  title: string;
  body: string;
};

export default async function PostsPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=8",
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error("Не вдалося завантажити публікації");
  }

  const posts: Post[] = await response.json();

  return (
    <main style={{
      maxWidth: "1000px",
      margin: "40px auto",
      padding: "20px"
    }}>
      <h1>Новини та публікації</h1>
      <p>Практична робота №9 — Завантаження даних і кешування</p>
      <h2>Кількість публікацій: {posts.length}</h2>

      <div style={{ display: "grid", gap: "16px" }}>
        {posts.map((post) => (
          <article key={post.id} style={{
            padding: "20px",
            border: "1px solid #888",
            borderRadius: "10px"
          }}>
            <h2>{post.id}. {post.title}</h2>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}




