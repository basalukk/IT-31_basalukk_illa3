"use client";

import { useActionState } from "react";
import { submitRequest, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitRequest,
    initialState
  );

  return (
    <form action={formAction} noValidate style={{
      display: "grid",
      gap: "12px",
      maxWidth: "550px",
      margin: "25px auto",
      padding: "25px",
      border: "1px solid #888",
      borderRadius: "12px"
    }}>
      <label htmlFor="fullName">ПІБ студента</label>
      <input
        id="fullName"
        name="fullName"
        placeholder="Введіть ваше ім'я"
        style={{ padding: "10px" }}
      />
      {state.errors.fullName && <p style={{ color: "red" }}>{state.errors.fullName[0]}</p>}

      <label htmlFor="email">Електронна пошта</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="example@gmail.com"
        style={{ padding: "10px" }}
      />
      {state.errors.email && <p style={{ color: "red" }}>{state.errors.email[0]}</p>}

      <label htmlFor="topic">Тема консультації</label>
      <select id="topic" name="topic" defaultValue="" style={{ padding: "10px" }}>
        <option value="" disabled>Оберіть тему</option>
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
        <option value="Next.js">Next.js</option>
      </select>
      {state.errors.topic && <p style={{ color: "red" }}>{state.errors.topic[0]}</p>}

      <label htmlFor="details">Запитання до викладача</label>
      <textarea
        id="details"
        name="details"
        rows={5}
        placeholder="Опишіть ваше запитання (мінімум 10 символів)"
        style={{ padding: "10px" }}
      />
      {state.errors.details && <p style={{ color: "red" }}>{state.errors.details[0]}</p>}

      <button
        type="submit"
        disabled={isPending}
        style={{
          padding: "12px",
          cursor: isPending ? "not-allowed" : "pointer",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}
      >
        {isPending ? "Надсилання..." : "Надіслати"}
      </button>

      {state.message && (
        <p
          role="status"
          aria-live="polite"
          style={{ color: state.success ? "green" : "red", fontWeight: "bold" }}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
