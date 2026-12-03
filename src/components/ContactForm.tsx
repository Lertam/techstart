"use client";
import { saveContactForm } from "@/lib/contact";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useActionState } from "react";

const ContactForm = () => {
  const [state, action, isPending] = useActionState(saveContactForm, {});

  return (
    <section
      id={"contact"}
      className={"py-20 bg-linear-to-b from-[#151520] to-[#0a0a0f]"}
    >
      <div className={"container mx-auto px-6"}>
        <div className={"max-w-4xl mx-auto"}>
          <h2 className={"text-4xl md:text-5xl font-bold text-center mb-4"}>
            Свяжитесь с нами
          </h2>
          <p className={"text-gray-400 text-center mb-12"}>
            Оставьте заявку, и мы свяжемся с вами в течение 24 часов
          </p>

          <div className={"glass p-8 md:p-12 rounded-2xl"}>
            <form id={"contactForm"} className={"space-y-6"} action={action}>
              <div className={"grid md:grid-cols-2 gap-6"}>
                <div>
                  <label className={"block mb-2 font-semibold"}>Имя</label>
                  <input
                    type={"text"}
                    name={"name"}
                    required
                    className={
                      "form-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none"
                    }
                    placeholder={"Ваше имя"}
                  />
                </div>
                <div>
                  <label className={"block mb-2 font-semibold"}>Email</label>
                  <input
                    type={"email"}
                    name={"email"}
                    required
                    className={
                      "form-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none"
                    }
                    placeholder={"your@email.com"}
                  />
                </div>
              </div>

              <div>
                <label className={"block mb-2 font-semibold"}>Компания</label>
                <input
                  type={"text"}
                  name={"company"}
                  className={
                    "form-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none"
                  }
                  placeholder={"Название компании"}
                />
              </div>

              <div>
                <label className={"block mb-2 font-semibold"}>Сообщение</label>
                <textarea
                  name={"message"}
                  rows={4}
                  required
                  className={
                    "form-input w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none resize-none"
                  }
                  placeholder={"Расскажите о вашем проекте..."}
                ></textarea>
              </div>
              {state.error && (
                <p className={"text-sm text-center text-red-500"}>
                  {state.error}
                </p>
              )}
              {state.success && (
                <p className={"text-sm text-center text-green-500"}>
                  Заявка успешно отправлена!
                </p>
              )}
              <button
                disabled={isPending}
                type={"submit"}
                className={
                  "w-full py-4 bg-linear-to-r from-indigo-500 to-purple-500 rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-indigo-500/50 transition transform hover:scale-[1.02] disabled:opacity-50"
                }
              >
                Отправить заявку
              </button>
            </form>

            <div
              id={"successMessage"}
              className={
                "hidden mt-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-center"
              }
            >
              {/* TODO Check icon size */}
              <FontAwesomeIcon
                icon={faCheckCircle}
                className={"text-green-500 text-2xl mb-2"}
              />
              <p className={"font-semibold"}>
                Спасибо! Ваша заявка отправлена.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ContactForm;
