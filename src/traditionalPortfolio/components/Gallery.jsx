import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination, Parallax, Autoplay } from "swiper/modules";
import translations from "./translations";
import { useLanguage } from "../../hooks/languageContext";
import { useIsMobile } from "../../hooks/useIsMobile";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

const mediaClass = "w-full h-40 scale-150 rounded parallax-bg object-cover object-top mb-10";

export function Gallery({ projects = [], darkMode }) {
  const isMobile = useIsMobile();
  const { t } = useLanguage();
  const textColor = darkMode ? "text-white" : "text-neutral-100";

  return (
    <div className="w-full max-w-6xl px-4 py-12 mx-auto">
      <Swiper
        modules={[EffectCoverflow, Navigation, Pagination, Parallax, Autoplay]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        parallax={true}
        slidesPerView={isMobile ? 1.2 : 3}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        speed={800}
        autoplay={{
          delay: 5000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        coverflowEffect={{
          rotate: 30,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        className={`w-full ${isMobile ? "h-[70vh]" : "h-[500px]"} overflow-visible relative ${
          darkMode ? "" : "light"
        }`}
      >
        {projects.map((project) => (
          <SwiperSlide
            key={project.title}
            className={`w-80 rounded-xl p-4 shadow-lg flex flex-col justify-between ${
              darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-neutral-900 hover:bg-neutral-600"
            } overflow-hidden`}
          >
            {({ isActive }) => (
              <>
                {/* Only the centered slide plays its video; the rest show a light still image */}
                {isActive && project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={project.title}
                    data-swiper-parallax="-10%"
                    className={mediaClass}
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    data-swiper-parallax="-10%"
                    className={mediaClass}
                  />
                )}

                <div className="mt-6 pt-2">
                  <h3 className={`text-xl font-semibold ${textColor}`}>{project.title}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`hover:underline text-sm ${textColor}`}
                    >
                      {t(translations.Projects.SeeMore)}
                    </a>
                  )}
                  <p
                    className={`text-sm opacity-90 overflow-auto max-h-30 ${
                      darkMode ? "text-white scrollbar-blue" : "text-neutral-100 scrollbar-light"
                    }`}
                  >
                    {t(project.description)}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
