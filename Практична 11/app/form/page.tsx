import RequestForm from "../components/RequestForm";

export default function FormPage() {
  return (
    <section>
      <h1>Оформлення замовлення</h1>
      <p style={{ marginBottom: 20 }}>
        Заповніть форму, щоб оформити замовлення в нашому магазині.
      </p>

      <RequestForm />
    </section>
  );
}
