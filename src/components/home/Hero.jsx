import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Restaurant hero"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#3c2b12]/20" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Great food, good vibes, and memorable moments in Ogbomoso.
          </h1>
          <p className="mt-6 text-base leading-8 text-white/80 sm:text-lg">
            Alata Milk & Honey is designed for customers who want satisfying meals,
            happy-hour experiences, cocktails, and a comfortable place to unwind.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/menu">Explore Menu</Button>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}