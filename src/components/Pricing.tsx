"use client";
import { faCheck, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";

const Pricing = () => {
  const router = useRouter();
  const handleSelectPlan = () => {
    const contactForm = document.getElementById("contact");
    if (contactForm) {
      router.replace("#contact");
    }
  };

  return (
    <section
      id={"pricing"}
      className={"py-20 bg-linear-to-b from-[#0a0a0f] to-[#151520]"}
    >
      <div className={"container mx-auto px-6"}>
        <h2 className={"text-4xl md:text-5xl font-bold text-center mb-4"}>
          Тарифные планы
        </h2>
        <p className={"text-gray-400 text-center mb-16 max-w-2xl mx-auto"}>
          Выберите план, который подходит именно вам
        </p>

        <div className={"grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"}>
          {/* Basic Plan */}
          <div className={"pricing-card glass p-8 rounded-2xl"}>
            <h3 className={"text-2xl font-bold mb-2"}>Стартовый</h3>
            <p className={"text-gray-400 mb-6"}>Для небольших проектов</p>
            <div className={"mb-6"}>
              <span className={"text-5xl font-bold"}>$29</span>
              <span className={"text-gray-400"}>/мес</span>
            </div>
            <ul className={"space-y-3 mb-8"}>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                До 5 пользователей
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                10 GB хранилище
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Базовая аналитика
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Email поддержка
              </li>
              <li className={"flex items-center text-gray-500"}>
                <FontAwesomeIcon icon={faTimes} width={14} className={"mr-3"} />{" "}
                API доступ
              </li>
            </ul>
            <button
              className={
                "w-full py-3 glass rounded-full font-semibold hover:bg-white/10 transition"
              }
              onClick={handleSelectPlan}
            >
              Выбрать план
            </button>
          </div>

          {/* Pro Plan */}
          <div className={"pricing-card pricing-popular glass p-8 rounded-2xl"}>
            <h3 className={"text-2xl font-bold mb-2"}>Профессиональный</h3>
            <p className={"text-gray-400 mb-6"}>Для растущих компаний</p>
            <div className={"mb-6"}>
              <span
                className={
                  "text-5xl font-bold bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
                }
              >
                $79
              </span>
              <span className={"text-gray-400"}>/мес</span>
            </div>
            <ul className={"space-y-3 mb-8"}>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                До 25 пользователей
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                100 GB хранилище
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Расширенная аналитика
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Приоритетная поддержка
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                API доступ
              </li>
            </ul>
            <button
              className={
                "w-full py-3 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition"
              }
              onClick={handleSelectPlan}
            >
              Выбрать план
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className={"pricing-card glass p-8 rounded-2xl"}>
            <h3 className={"text-2xl font-bold mb-2"}>Корпоративный</h3>
            <p className={"text-gray-400 mb-6"}>Для крупных организаций</p>
            <div className={"mb-6"}>
              <span className={"text-5xl font-bold"}>$199</span>
              <span className={"text-gray-400"}>/мес</span>
            </div>
            <ul className={"space-y-3 mb-8"}>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Неограниченно пользователей
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                1 TB хранилище
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                AI-аналитика
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Персональный менеджер
              </li>
              <li className={"flex items-center"}>
                <FontAwesomeIcon
                  icon={faCheck}
                  width={14}
                  className={"text-green-500 mr-3"}
                />{" "}
                Custom интеграции
              </li>
            </ul>
            <button
              className={
                "w-full py-3 glass rounded-full font-semibold hover:bg-white/10 transition"
              }
              onClick={handleSelectPlan}
            >
              Связаться с нами
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
