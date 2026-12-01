import RequestForm from "./components/RequestForm";

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      padding: "35px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1 style={{ textAlign: "center" }}>
        Запис на консультацію
      </h1>

      <p style={{ textAlign: "center" }}>
        Практична робота №10 — Форми, Server Actions та валідація
      </p>

      <RequestForm />
    </main>
  );
}
