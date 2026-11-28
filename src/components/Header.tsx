"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faBars } from "@fortawesome/free-solid-svg-icons";
import { FC, useEffect } from "react";
import Link from "next/link";

const Header: FC = () => {
  useEffect(() => {
    const saved = localStorage.getItem("themeMode") === "dark";
    const isDark =
      saved ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches) ||
      false;

    if (isDark) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, []);
  return (
    <nav className={"fixed w-full z-50 glass top-0"}>
      <div
        className={
          "container mx-auto px-6 py-4 flex justify-between items-center"
        }
      >
        <Link href={"/"} className={"flex items-center space-x-2"}>
          <FontAwesomeIcon
            icon={faRocket}
            width={"1.875rem"}
            className={"text-indigo-500"}
          />
          <span className={"text-2xl font-bold"}>TechStart</span>
        </Link>

        <div className={"hidden md:flex items-center space-x-8"}>
          <a href={"#features"} className={"hover:text-indigo-400 transition"}>
            Возможности
          </a>
          <a href={"#pricing"} className={"hover:text-indigo-400 transition"}>
            Тарифы
          </a>
          <a href={"#team"} className={"hover:text-indigo-400 transition"}>
            Команда
          </a>
          <a href={"#contact"} className={"hover:text-indigo-400 transition"}>
            Контакты
          </a>
        </div>

        <div className={"flex items-center space-x-4"}>
          <div
            className={"theme-toggle"}
            id={"themeToggle"}
            onClick={(ev) => {
              ev.stopPropagation();

              const isDark = document.body.classList.contains("dark");

              if (isDark) {
                localStorage.removeItem("themeMode");
                document.body.classList.remove("dark");
                document.body.classList.add("light");
              } else {
                localStorage.setItem("themeMode", "dark");
                document.body.classList.remove("light");
                document.body.classList.add("dark");
              }
            }}
          ></div>
          <button className={"md:hidden text-2xl"} id={"mobileMenuBtn"}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      <div className={"md:hidden hidden glass p-4"} id={"mobileMenu"}>
        <a href={"#features"} className={"block py-2 hover:text-indigo-400"}>
          Возможности
        </a>
        <a href={"#pricing"} className={"block py-2 hover:text-indigo-400"}>
          Тарифы
        </a>
        <a href={"#team"} className={"block py-2 hover:text-indigo-400"}>
          Команда
        </a>
        <a href={"#contact"} className={"block py-2 hover:text-indigo-400"}>
          Контакты
        </a>
      </div>
    </nav>
  );
};

export default Header;
