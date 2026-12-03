import {
  faChartLine,
  faHeadset,
  faPlug,
  faRobot,
  faShieldAlt,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Features = () => {
  return (
    <section id={"features"} className={"py-20"}>
      <div className={"container mx-auto px-6"}>
        <h2 className={"text-4xl md:text-5xl font-bold text-center mb-4"}>
          Возможности платформы
        </h2>
        <p className={"text-gray-400 text-center mb-16 max-w-2xl mx-auto"}>
          Всё необходимое для масштабирования вашего бизнеса в одном месте
        </p>

        <div className={"grid md:grid-cols-2 lg:grid-cols-3 gap-8"}>
          {/* Feature 1 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faChartLine} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>
              Аналитика в реальном времени
            </h3>
            <p className={"text-gray-400"}>
              Мощные инструменты аналитики для принятия обоснованных решений на
              основе данных.
            </p>
          </div>

          {/* Feature 2 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faRobot} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>AI-автоматизация</h3>
            <p className={"text-gray-400"}>
              Искусственный интеллект автоматизирует рутинные задачи и
              оптимизирует процессы.
            </p>
          </div>

          {/* Feature 3 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faShieldAlt} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>Безопасность данных</h3>
            <p className={"text-gray-400"}>
              Корпоративный уровень защиты с шифрованием end-to-end и
              соответствием GDPR.
            </p>
          </div>

          {/* Feature 4 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faUsers} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>Командная работа</h3>
            <p className={"text-gray-400"}>
              Инструменты для эффективной коллаборации команды в едином
              пространстве.
            </p>
          </div>

          {/* Feature 5 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faPlug} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>API интеграции</h3>
            <p className={"text-gray-400"}>
              Бесшовная интеграция с более чем 100+ популярными сервисами и
              платформами.
            </p>
          </div>

          {/* Feature 6 */}
          <div className={"feature-card glass p-8 rounded-2xl"}>
            <div
              className={
                "w-16 h-16 bg-linear-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-6"
              }
            >
              <FontAwesomeIcon icon={faHeadset} width={"1.5rem"} />
            </div>
            <h3 className={"text-xl font-bold mb-3"}>Поддержка 24/7</h3>
            <p className={"text-gray-400"}>
              Круглосуточная техническая поддержка и персональный менеджер для
              каждого клиента.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Features;
