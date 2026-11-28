import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faRocket } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Footer = () => (
  <footer className={"py-12 border-t border-white/10"}>
    <div className={"container mx-auto px-6"}>
      <div className={"grid md:grid-cols-4 gap-8 mb-8"}>
        <div>
          <div className={"flex items-center space-x-2 mb-4"}>
            <FontAwesomeIcon
              icon={faRocket}
              width={"1.5rem"}
              className={"text-indigo-500"}
            />
            <span className={"text-xl font-bold"}>TechStart</span>
          </div>
          <p className={"text-gray-400 text-sm"}>
            Инновационные технологические решения для вашего бизнеса
          </p>
        </div>

        <div>
          <h4 className={"font-bold mb-4"}>Продукт</h4>
          <ul className={"space-y-2 text-gray-400 text-sm"}>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Возможности
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Тарифы
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Интеграции
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Обновления
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={"font-bold mb-4"}>Компания</h4>
          <ul className={"space-y-2 text-gray-400 text-sm"}>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                О нас
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Блог
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Карьера
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Контакты
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={"font-bold mb-4"}>Поддержка</h4>
          <ul className={"space-y-2 text-gray-400 text-sm"}>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Документация
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                FAQ
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Статус системы
              </a>
            </li>
            <li>
              <a href={"#"} className={"hover:text-indigo-400"}>
                Поддержка
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className={
          "border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center"
        }
      >
        <p className={"text-gray-400 text-sm mb-4 md:mb-0"}>
          © 2026 TechStart. Все права защищены.
        </p>
        <div className={"flex space-x-6"}>
          <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
            <FontAwesomeIcon icon={faTwitter} className={"text-xl"} />
          </a>
          <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
            <FontAwesomeIcon icon={faLinkedin} className={"text-xl"} />
          </a>
          <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
            <FontAwesomeIcon icon={faGithub} className={"text-xl"} />
          </a>
          <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
            <FontAwesomeIcon icon={faInstagram} className={"text-xl"} />
          </a>
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
