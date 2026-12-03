import {
  faDribbble,
  faGithub,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

const Team = () => (
  <section id={"team"} className={"py-20"}>
    <div className={"container mx-auto px-6"}>
      <h2 className={"text-4xl md:text-5xl font-bold text-center mb-4"}>
        Наша команда
      </h2>
      <p className={"text-gray-400 text-center mb-16 max-w-2xl mx-auto"}>
        Талантливые профессионалы, создающие будущее технологий
      </p>

      <div className={"grid md:grid-cols-2 lg:grid-cols-4 gap-8"}>
        {/* Team Member 1 */}
        <div className={"team-member text-center"}>
          <div className={"relative mb-6 overflow-hidden rounded-2xl"}>
            <Image
              src={"/photo-1560250097-0b93528c311a.jpg"}
              alt={"CEO"}
              className={"w-full aspect-square object-cover"}
              width={400}
              height={400}
            />
          </div>
          <h3 className={"text-xl font-bold mb-1"}>Александр Петров</h3>
          <p className={"text-indigo-400 mb-2"}>CEO & Founder</p>
          <p className={"text-gray-400 text-sm"}>
            10+ лет опыта в tech-индустрии
          </p>
          <div className={"flex justify-center space-x-4 mt-4"}>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faLinkedin} className={"text-xl"} />
            </a>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faTwitter} className={"text-xl"} />
            </a>
          </div>
        </div>

        {/* Team Member 2 */}
        <div className={"team-member text-center"}>
          <div className={"relative mb-6 overflow-hidden rounded-2xl"}>
            <img
              src={"/photo-1573496359142-b8d87734a5a2.jpg"}
              alt={"CTO"}
              className={"w-full aspect-square object-cover"}
              width={400}
              height={400}
            />
          </div>
          <h3 className={"text-xl font-bold mb-1"}>Елена Смирнова</h3>
          <p className={"text-indigo-400 mb-2"}>CTO</p>
          <p className={"text-gray-400 text-sm"}>
            Эксперт по AI и машинному обучению
          </p>
          <div className={"flex justify-center space-x-4 mt-4"}>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faLinkedin} className={"text-xl"} />
            </a>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faTwitter} className={"text-xl"} />
            </a>
          </div>
        </div>

        {/* Team Member 3 */}
        <div className={"team-member text-center"}>
          <div className={"relative mb-6 overflow-hidden rounded-2xl"}>
            <img
              src={"/photo-1472099645785-5658abf4ff4e.jpg"}
              alt={"Lead Developer"}
              className={"w-full aspect-square object-cover"}
              width={400}
              height={400}
            />
          </div>
          <h3 className={"text-xl font-bold mb-1"}>Дмитрий Иванов</h3>
          <p className={"text-indigo-400 mb-2"}>Lead Developer</p>
          <p className={"text-gray-400 text-sm"}>Full-stack разработчик</p>
          <div className={"flex justify-center space-x-4 mt-4"}>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faLinkedin} className={"text-xl"} />
            </a>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faGithub} className={"text-xl"} />
            </a>
          </div>
        </div>

        {/* Team Member 4 */}
        <div className={"team-member text-center"}>
          <div className={"relative mb-6 overflow-hidden rounded-2xl"}>
            <img
              src={"/photo-1580489944761-15a19d654956.jpg"}
              alt={"Product Manager"}
              className={"w-full aspect-square object-cover"}
              width={400}
              height={400}
            />
          </div>
          <h3 className={"text-xl font-bold mb-1"}>Анна Козлова</h3>
          <p className={"text-indigo-400 mb-2"}>Product Manager</p>
          <p className={"text-gray-400 text-sm"}>UX/UI дизайнер и стратег</p>
          <div className={"flex justify-center space-x-4 mt-4"}>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faLinkedin} className={"text-xl"} />
            </a>
            <a href={"#"} className={"text-gray-400 hover:text-indigo-400"}>
              <FontAwesomeIcon icon={faDribbble} className={"text-xl"} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Team;
