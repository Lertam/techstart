import { Resend } from "resend";

export const sendEmailResend = async ({
  name,
  email,
  company,
  details,
}: {
  name: string;
  email: string;
  company: string;
  details: string;
}): Promise<void> => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("No Resend API key");
  }

  if (!process.env.TARGET_EMAIL) {
    throw new Error("No target email configured");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    await resend.emails.send({
      from: "info@techstart.com",
      to: process.env.TARGET_EMAIL,
      subject: "Новая заявка",
      text: `Имя: ${name}\nEmail: ${email}\nКомпания: ${company}\nДетали: ${details}`,
      html: `<p>Имя: ${name}</p><p>Email: ${email}</p><p>Компания: ${company}</p><p>Детали: ${details}</p>`,
    });
  } catch (ex) {
    console.error("Cannot send email", ex);
  }
  console.log("Sended email to", process.env.TARGET_EMAIL);
};

export const sendEmailMailo = async ({
  name,
  email,
  company,
  details,
}: {
  name: string;
  email: string;
  company: string;
  details: string;
}): Promise<void> => {
  if (!process.env.MAILO_API_KEY) {
    throw new Error("No MAILO API key");
  }

  const BASE_URL = "https://api.mailopost.ru/v1";

  // TODO Use environment for from_email
  const data = {
    from_email: process.env.MAILO_FROM_EMAIL,
    from_name: "TechStart",
    to: process.env.TARGET_EMAIL,
    subject: "Новая заявка",
    text: `Имя: ${name}\nEmail: ${email}\nКомпания: ${company}\nДетали: ${details}`,
    html: `<p>Имя: ${name}</p><p>Email: ${email}</p><p>Компания: ${company}</p><p>Детали: ${details}</p>`,
  };

  await fetch(`${BASE_URL}/email/messages`, {
    body: JSON.stringify(data),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.MAILO_API_KEY}`,
    },
  });

  // TODO Check errors from mailo

  console.log("Sended email to", process.env.TARGET_EMAIL);
};
