import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const targetRef = useRef(null);

  // Kita buat area scroll lebih panjang (120vh) agar efek parallax-nya terasa lebih lama
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  // Setup kecepatan Parallax yang SANGAT berbeda untuk menciptakan ilusi 3D
  // Teks raksasa turun perlahan
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  // Gambar Utama (tengah) naik perlahan
  const mainImgY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  // Gambar Kiri (depan) naik SANGAT cepat
  const frontImgY = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);
  // Gambar Kanan (belakang) turun perlahan
  const backImgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      ref={targetRef}
      className="relative w-full h-[120vh] bg-stone-100 overflow-hidden flex items-center justify-center"
    >
      {/* LAYER 1 (Paling Belakang): Gambar Kanan Atas */}
      <motion.div
        style={{ y: backImgY }}
        className="absolute z-0 top-[10%] right-[5%] md:right-[15%] w-[40vw] md:w-[20vw] h-[30vh] md:h-[40vh] rounded-3xl overflow-hidden shadow-2xl brightness-75 grayscale"
      >
        <img
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
          alt="Atlas Back"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* LAYER 2: Gambar Utama Tengah */}
      <motion.div
        style={{ y: mainImgY }}
        className="absolute z-10 w-[70vw] md:w-[35vw] h-[50vh] md:h-[70vh] rounded-[2rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Atlas Main"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* LAYER 3: Teks Raksasa Brutalist (Menimpa gambar tengah) */}
      <motion.div
        style={{ y: textY }}
        className="absolute z-20 w-full text-center pointer-events-none mix-blend-difference text-white"
      >
        {/* Mix-blend-difference akan membuat teks berubah warna otomatis jika menabrak area terang/gelap gambar */}
        <h1 className="text-[25vw] md:text-[18vw] leading-[0.75] font-black tracking-tighter">
          ATLAS
        </h1>
        <h1
          className="text-[25vw] md:text-[18vw] leading-[0.75] font-black tracking-tighter text-transparent"
          style={{ WebkitTextStroke: "2px white" }}
        >
          ATLAS
        </h1>
      </motion.div>

      {/* LAYER 4 (Paling Depan): Gambar Kiri Bawah & CTA */}
      <motion.div
        style={{ y: frontImgY }}
        className="absolute z-30 bottom-[15%] left-[5%] md:left-[10%] w-[45vw] md:w-[22vw] h-[25vh] md:h-[35vh] rounded-[2rem] overflow-hidden shadow-2xl"
      >
        <img
          src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop"
          alt="Atlas Front"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Teks & Tombol (Foreground Static/Fade) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 z-40 w-full px-6 md:px-20 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end pointer-events-auto"
      >
        <p className="text-stone-800 font-bold max-w-xs text-lg mb-6 md:mb-0 bg-stone-100/50 backdrop-blur-md p-4 rounded-xl">
          Tidak ada ruang untuk ego, hanya progres murni setiap harinya.
        </p>

        <button className="px-10 py-5 bg-orange-500 text-white font-black uppercase tracking-widest rounded-full hover:bg-stone-900 transition-all duration-300 transform hover:scale-105 shadow-xl">
          Mulai Latihan
        </button>
      </motion.div>
    </section>
  );
}
