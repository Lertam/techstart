import Image from "next/image";

const Hero = () => {
  return (
    <section
      className={
        "min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
      }
      id={"hero"}
    >
      <div className={"absolute inset-0 animated-gradient opacity-20"}></div>
      <div
        className={
          "absolute inset-0 bg-linear-to-b from-transparent via-[#0a0a0f]/50 to-[#0a0a0f]"
        }
      ></div>

      <div className={"container mx-auto px-6 text-center relative z-10"}>
        <h1
          className={"text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up"}
        >
          Будущее технологий
          <br />
          <span
            className={
              "bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
            }
          >
            начинается здесь
          </span>
        </h1>

        <p
          className={
            "text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto animate-fade-in-up delay-100"
          }
        >
          Инновационные решения для вашего бизнеса. Автоматизация, аналитика и
          рост с TechStart.
        </p>

        <div
          className={
            "flex flex-col md:flex-row gap-4 justify-center animate-fade-in-up delay-200"
          }
        >
          <a
            href={"#contact"}
            className={
              "px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition transform hover:scale-105"
            }
          >
            Начать бесплатно
          </a>
          <a
            href={"#features"}
            className={
              "px-8 py-4 glass rounded-full font-semibold hover:bg-white/10 transition"
            }
          >
            Узнать больше
          </a>
        </div>

        <div className={"mt-16 animate-fade-in-up delay-300"}>
          <Image
            src={"/photo-1551288049-bebda4e38f71.jpg"}
            alt={"Dashboard Preview"}
            className={"rounded-2xl shadow-2xl mx-auto max-w-4xl"}
            width={1200}
            height={600}
            loading={"eager"}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
