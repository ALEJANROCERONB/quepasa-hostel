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
    image: "/images/photoshoot/active.jpg", // IMAGE 2
    icon: "/images/icons/active.png", // ICON 2
    title: "ACTIVE LIFESTYLE",
    text: "Gym, basketball court and Ninja-style fitness course.",
  },
  {
    color: "#0144AF",
    image: "/images/photoshoot/tours.jpg", // IMAGE 3
    icon: "/images/icons/tours.png", // ICON 3
    title: "TOURS & ACTIVITIES",
    text: "Island hopping, boat party, countryside tour, all available.",
  },
  {
    color: "#C3D42C",
    image: "/images/photoshoot/work.jpg", // IMAGE 4
    icon: "/images/icons/work.png", // ICON 4
    title: "WORK AND TRAVEL",
    text: "Coworking spaces and fast Wi-Fi.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-nunito text-pink text-4xl md:text-5xl leading-tight mb-6">
            More than just a place to stay,
            <br />
            <span className="text-yellow">a home away from home</span>
          </h2>

          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            We're the Utopia where backpackers, digital nomads and adventurers
            from all over the world share stories, laughs and memories.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative pb-16"
            >
              {/* Background image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100">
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
                className="absolute -bottom-14 left-3 right-3 min-h-[220px] rounded-2xl p-4 text-center shadow-xl flex flex-col items-center justify-center"
                style={{ backgroundColor: feature.color }}
              >
                {/* Icon */}
                <div className="flex justify-center mb-3">
                  {feature.icon ? (
                    <img
                      src={feature.icon}
                      alt=""
                      className="w-20 h-20 object-contain"
                    />
                  ) : (
                    <div className="w-10 h-10" />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-nunito font-black text-lg mb-2 text-white">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="font-nunito font-bold text-sm leading-relaxed text-white">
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
