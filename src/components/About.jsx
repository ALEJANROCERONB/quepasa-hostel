import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

// "\n" in text marks the line breaks used on wide screens.
const features = [
  {
    color: "#FFB52B",
    image: "/images/photoshoot/lollipops.jpg",
    icon: "/images/icons/social.png",
    title: "COMMUNITY:",
    text: "Friendly hospitality and\nmeeting travellers from\naround the world.",
  },
  {
    color: "#E94087",
    image: "/images/photoshoot/active.jpg",
    icon: "/images/icons/active.png",
    title: "ACTIVE LIFESTYLE:",
    text: "Gym, basketball court and\nNinja-style fitness course.",
  },
  {
    color: "#5CBEBD",
    image: "/images/photoshoot/tours.jpg",
    icon: "/images/icons/tours.png",
    title: "TOURS & ACTIVITIES:",
    text: "Island hopping,\nboat party, countryside\ntour, all available.",
  },
  {
    color: "#C3D42C",
    image: "/images/photoshoot/work.jpg",
    icon: "/images/icons/work.png",
    title: "WORK AND TRAVEL:",
    text: "Coworking spaces\nand fast Wi-Fi.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="scroll-mt-12 md:scroll-mt-4 py-14 md:py-24 px-4 md:px-[2vw] bg-white font-dm"
      ref={ref}
    >
      <div className="max-w-[1768px] mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="font-title uppercase text-pink text-[clamp(2rem,4.65vw,5.375rem)] leading-[0.86] mb-5 md:mb-[2.2vw]">
            More than just a place to stay,
            <br />
            <span className="text-[#FFB52B]">
              a home away from home
            </span>
          </h2>

          <p className="text-black font-semibold text-[clamp(1.125rem,1.4vw,1.625rem)] leading-[1.1] text-balance">
            We're the Utopia where backpackers, digital nomads and adventurers{" "}
            <br className="hidden md:block" />
            from all over the world share stories, laughs and memories.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-[2.9vw]">

          {features.map((feature, index) => (
            // Sizes in cqw are relative to the card width, so cards keep their proportions
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="flex flex-col [container-type:inline-size]"
            >

              {/* Background image */}
              <div className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden bg-gray-200">
                {feature.image && (
                  <img
                    src={feature.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Information panel overlapping the photo */}
              <div
                className="relative flex-1 w-[88%] mx-auto -mt-[31.5%] min-h-[77cqw] rounded-[12.5cqw] px-[2cqw] pt-[7cqw] pb-[9cqw] text-center text-white"
                style={{ backgroundColor: feature.color }}
              >
                {feature.icon && (
                  <img
                    src={feature.icon}
                    alt=""
                    className="w-[30cqw] mx-auto mb-[6cqw]"
                  />
                )}

                <h3 className="font-bold text-[8cqw] leading-none mb-[7cqw]">
                  {feature.title}
                </h3>

                <p className="font-semibold text-[max(0.75rem,5.2cqw)] leading-[1.12] text-balance lg:whitespace-pre-line">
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
