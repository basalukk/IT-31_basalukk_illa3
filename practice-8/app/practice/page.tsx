import InteractiveList from "./InteractiveList";

export type Book = {
  id: number;
  title: string;
  author: string;
  genre: string;
};

const books: Book[] = [
  { id: 1, title: "Гаррі Поттер і філософський камінь", author: "Джоан Ролінґ", genre: "Фантастика" },
  { id: 2, title: "Володар перснів", author: "Джон Толкін", genre: "Фантастика" },
  { id: 3, title: "Маленький принц", author: "Антуан де Сент-Екзюпері", genre: "Пригоди" },
  { id: 4, title: "Дюна", author: "Френк Герберт", genre: "Фантастика" },
  { id: 5, title: "Шерлок Холмс", author: "Артур Конан Дойл", genre: "Детектив" },
  { id: 6, title: "Тореадори з Васюківки", author: "Всеволод Нестайко", genre: "Пригоди" },
];

export default function PracticePage() {
  return (
    <main style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <h1>Електронна бібліотека</h1>
      <p>Практична робота №8 — Server vs Client Components</p>
      <h2>Загальна кількість книг: {books.length}</h2>

      <InteractiveList items={books} />
    </main>
  );
}
