"use server";

import { z } from "zod";

const orderSchema = z.object({
  fullName: z.string().trim().min(2, "Введіть мінімум 2 символи"),
  email: z.string().trim().email("Введіть коректний email"),
  product: z.string().trim().min(2, "Вкажіть товар"),
  quantity: z.coerce.number().int().min(1, "Мінімум 1 товар").max(100),
});

export type OrderState = {
  success: boolean;
  message: string;
  errors: {
    fullName?: string[];
    email?: string[];
    product?: string[];
    quantity?: string[];
  };
};

export async function submitOrder(
  _prevState: OrderState,
  formData: FormData
): Promise<OrderState> {
  const result = orderSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    product: formData.get("product"),
    quantity: formData.get("quantity"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "Перевірте правильність заповнення форми.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  return {
    success: true,
    message: "Замовлення успішно перевірено! Дякуємо за покупку.",
    errors: {},
  };
}
