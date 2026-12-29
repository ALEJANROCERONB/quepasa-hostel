import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    color: "#F2BE35",
    image: "/images/photoshoot/lollipops.jpg",
    icon: "/images/icons/social.png",
    title: "COMMUNITY",
    text: "Friendly hospitality and meeting travellers from around the world.",
  },
  {
    color: "#E94087",
    image: "/images/photoshoot/active.jpg",
    icon: "/images/icons/active.png",
    title: "ACTIVE LIFESTYLE",
    text: "Gym, basketball court and Ninja-style fitness course.",
  },
  {
    color: "#0144AF",
    image: "/images/photoshoot/tours.jpg",
    icon: "/images/icons/tours.png",
    title: "TOURS & ACTIVITIES",
    text: "Island hopping, boat party, countryside tour, all available.",
  },
  {
    color: "#C3D42C",
    image: "/images/photoshoot/work.jpg",
    icon: "/images/icons/work.png",
    title: "WORK AND TRAVEL",
    text: "Coworking spaces and fast Wi-Fi.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="py-14 md:py-24 px-4 md:px-6 bg-white"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="font-nunito text-pink text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 md:mb-6">
            More than just a place to stay,
            <br />
            <span className="text-yellow">
              a home away from home
            </span>
          </h2>

          <p className="text-gray-500 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            We're the Utopia where backpackers, digital nomads and adventurers
            from all over the world share stories, laughs and memories.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-20 md:gap-8">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative pb-12 md:pb-16"
            >

              {/* Background image */}
              <div className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden bg-gray-100">
                {feature.image ? (
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </div>

              {/* Floating information card */}
              <div
                className="
                  absolute
                  -bottom-10 md:-bottom-14
                  left-1 right-1 md:left-3 md:right-3
                  min-h-[170px] md:min-h-[220px]
                  rounded-xl md:rounded-2xl
                  p-2.5 md:p-4
                  text-center shadow-xl
                  flex flex-col items-center justify-center
                "
                style={{ backgroundColor: feature.color }}
              >

                {/* Icon */}
                <div className="flex justify-center mb-1.5 md:mb-3">
                  {feature.icon ? (
                    <img
                      src={feature.icon}
                      alt=""
                      className="w-12 h-12 md:w-20 md:h-20 object-contain"
                    />
                  ) : (
                    <div className="w-10 h-10" />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-nunito font-black text-xs sm:text-sm md:text-lg mb-1 md:mb-2 text-white leading-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="font-nunito font-bold text-[10px] sm:text-xs md:text-sm leading-snug md:leading-relaxed text-white">
                  {feature.text}
                </p>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
