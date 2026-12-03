"use server";
import { z } from "zod";
import { sendEmailResend, sendEmailMailo } from "./utils";

const schema = z.object({
  name: z.string("Укажите имя").min(3),
  email: z.email("Укажите корректный Email"),
  company: z.string("Укажите название компании"),
  message: z.string("Расскажите о себе"),
});

export const saveContactForm = async (
  state: { error?: string; success?: boolean },
  data: FormData,
): Promise<{ error?: string; success?: boolean }> => {
  const result = schema.safeParse({
    name: data.get("name"),
    email: data.get("email"),
    company: data.get("company"),
    message: data.get("message"),
  });

  if (!result.success) {
    return { error: result.error.message };
  }
  const { data: parsedInput } = result;
  const { name, email, company, message } = parsedInput;

  await sendEmailMailo({ name, email, company, details: message });

  return { success: true };
};
