import { motion } from "framer-motion";
import { images } from "../images";
import heroBanner from "/images/QuePasaWebsiteBanner.svg";

const ratings = [
  { icon: "⭐", text: "9.9 Hostelworld" },
  { icon: "⭐", text: "5.0 Google Maps reviews" },
];

const facilities = [
  { icon: "🏋️", text: "Gym" },
  { icon: "🏊", text: "Pool" },
  { icon: "🏀", text: "Basketball court" },
  { icon: "🗺️", text: "Tours" },
];

const HOSTELWORLD_URL =
  "https://www.hostelworld.com/pwa/hosteldetails.php/Qu-Pasa-Hostel/Panglao-Island/333889";
const badgeAlt = "Hostelworld Customer Ratings 2026 — Superb 9.9";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full flex flex-col items-center text-center px-0 mt-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0144AF 0%, #0260d0 50%, #5CBEBD 100%)",
      }}
    >
      {/* Background photo — heavily filtered + blue tint so it never competes with the logo */}
      {heroBanner && (
        <>
          <img
            src={heroBanner}
            alt="Qué Pasa Hostel"
            fetchPriority="high"
            className="block w-full h-auto"
          />
          {/* <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(1,68,175,0.85) 0%, rgba(2,60,150,0.72) 50%, rgba(92,190,189,0.6) 100%)' }}
          /> */}
        </>
      )}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center"
      ></motion.div>

      {/* Hostelworld award — floating sticker on desktop */}
    </section>
  );
}
