import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionLabel from "./SectionLabel";
import { images } from "../images";

const rooms = [
  {
    name: "Mixed Dorm",
    image: images.rooms.mixedDorm,
    sticker: "/images/icons/mix.png",
    stickerPosition: "w-[60%] -left-[11%] md:w-[71%] md:-left-[17.5%]",
    desc: "Spacious room with XL bunkbeds and sound-reduced insulated walls. The room has air conditioning, WiFi access, desk and chairs, and each bed has its own power outlet and reading light.",
    emoji: "🛏️",
    badge: "MIXED",
    badgeColor: "#E94087",
    gradient: "linear-gradient(135deg, #5CBEBD, #0144AF)",
    descriptionColor: "#FFB52B",
    btnColor: "bg-pink",
  },
  {
    name: "Female Only Dorm",
    image: images.rooms.femaleDorm,
    sticker: "/images/icons/girls.png",
    stickerPosition: "w-[62%] -right-[12%] md:w-[77%] md:-right-[21.5%]",
    imagePosition: "50% 62%", // portrait photo: keep the face in frame
    desc: "With an ensuite bathroom. A spacious room with XL beds and sound-reduced insulated walls. The room has air conditioning, WiFi access, desk and chairs, and each bed has its own power outlet and reading light.",
    emoji: "🛏️🛏️",
    badge: "FEMALE ONLY",
    badgeColor: "#EC6B37",
    gradient: "linear-gradient(135deg, #C3D42C, #5CBEBD)",
    descriptionColor: "#E94087",
    btnColor: "bg-[#FFB52B]",
  },
];

export default function Rooms() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="rooms"
      className="relative overflow-hidden pt-64 pb-24 px-6 bg-white"
      ref={ref}
    >
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 w-full pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1440 190"
          preserveAspectRatio="none"
          className="block w-full h-[150px] md:h-[190px]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Yellow background wave */}
          <path
            d="
        M0 0
        H1440
        V35
        C1320 65 1260 105 1130 130
        C1000 155 940 150 850 85
        C760 20 680 25 560 65
        C400 115 290 165 180 155
        C100 150 40 120 0 95
        Z
      "
            fill="#FFB52B"
          />

          {/* Pink decorative wave - closed shape */}
          <path
            d="
        M0 95
        C40 120 100 150 180 155
        C290 165 400 115 560 65
        C680 25 760 20 850 85
        C940 150 1000 155 1130 130
        C1260 105 1320 65 1440 35
        L1440 65
        C1320 95 1260 135 1130 160
        C1000 185 940 180 850 115
        C760 50 680 55 560 95
        C400 145 290 190 180 180
        C100 175 40 145 0 125
        Z
      "
            fill="#E94087"
          />
        </svg>
      </div>
      <div className="w-full md:w-[84vw] max-w-[1588px] mx-auto relative z-10 font-dm">
        <div className="text-center mb-24 lg:mb-[5.6vw] 2xl:mb-[105px]">
          <h2 className="font-title uppercase text-pink text-[clamp(2.5rem,4.55vw,5.375rem)] leading-[0.9] mb-1">
            Find your <span className="text-[#FFB52B]">space</span>
          </h2>
          <p className="text-black font-semibold text-[clamp(1.125rem,1.35vw,1.6rem)] leading-[1.12]">
            Comfortable dorms designed
            <br />
            for good sleep and great company.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-24 md:gap-[5.4%]">
          {rooms.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col"
            >
              {/* Sticker overlapping the card's top corner */}
              <img
                src={r.sticker}
                alt=""
                className={`absolute top-0 -translate-y-[62%] ${r.stickerPosition} z-10 max-w-none pointer-events-none`}
              />

              {/* Photo (the color panel below overlaps its bottom edge) */}
              <div
                className="relative aspect-[752/400] flex items-center justify-center text-5xl overflow-hidden rounded-t-3xl"
                style={{ background: r.gradient }}
              >
                {r.image ? (
                  <img
                    src={r.image}
                    alt={r.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: r.imagePosition }}
                  />
                ) : (
                  r.emoji
                )}
              </div>

              <div
                className="relative flex-1 flex flex-col items-center text-center -mt-8 xl:-mt-12 rounded-[2rem] xl:rounded-[3rem] px-6 xl:px-12 pt-7 xl:pt-8 pb-7"
                style={{ backgroundColor: r.descriptionColor }}
              >
                <p className="text-white font-semibold text-[clamp(1rem,1.15vw,1.35rem)] leading-[1.15] mb-6">
                  {r.desc}
                </p>
                <a
                  href="#booking"
                  className={`${r.btnColor} mt-auto text-white uppercase font-semibold text-[clamp(1rem,1.15vw,1.35rem)] leading-none px-5 py-4 rounded-full hover:scale-105 transition-transform`}
                >
                  Book now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
