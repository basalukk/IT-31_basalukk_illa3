"use client";

import { useActionState } from "react";
import { submitOrder, type OrderState } from "../actions";

const initialState: OrderState = {
  success: false,
  message: "",
  errors: {},
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitOrder,
    initialState
  );

  return (
    <form
      action={formAction}
      style={{
        background: "white",
        padding: 25,
        borderRadius: 12,
        maxWidth: 550,
        boxShadow: "0 2px 8px #0001",
      }}
    >
      <label htmlFor="fullName">Ваше ім&apos;я та прізвище</label>
      <input
        id="fullName"
        name="fullName"
        type="text"
        placeholder="Іван Петренко"
        required
        style={inputStyle}
      />
      {state.errors.fullName && <p style={errorStyle}>{state.errors.fullName[0]}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="example@gmail.com"
        required
        style={inputStyle}
      />
      {state.errors.email && <p style={errorStyle}>{state.errors.email[0]}</p>}

      <label htmlFor="product">Назва товару</label>
      <input
        id="product"
        name="product"
        type="text"
        placeholder="Наприклад, Apple"
        required
        style={inputStyle}
      />
      {state.errors.product && <p style={errorStyle}>{state.errors.product[0]}</p>}

      <label htmlFor="quantity">Кількість</label>
      <input
        id="quantity"
        name="quantity"
        type="number"
        min="1"
        max="100"
        defaultValue="1"
        required
        style={inputStyle}
      />
      {state.errors.quantity && <p style={errorStyle}>{state.errors.quantity[0]}</p>}

      <button
        type="submit"
        disabled={isPending}
        style={{
          background: "#2563eb",
          color: "white",
          border: 0,
          padding: "12px 22px",
          borderRadius: 8,
          marginTop: 15,
          opacity: isPending ? 0.6 : 1,
        }}
      >
        {isPending ? "Надсилання..." : "Оформити замовлення"}
      </button>

      {state.message && (
        <p
          aria-live="polite"
          style={{
            marginTop: 18,
            color: state.success ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 11,
  marginTop: 7,
  marginBottom: 15,
  border: "1px solid #ccc",
  borderRadius: 7,
};

const errorStyle = {
  color: "red",
  fontSize: 14,
  marginTop: -10,
  marginBottom: 12,
};

