import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { title: "PROGRAMS", href: "#" },
  { title: "FACILITIES", href: "#" },
  { title: "TRAINERS", href: "#" },
  { title: "MEMBERSHIP", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Mencegah scroll body saat menu full-screen terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* --- LAYER 1: NAVBAR UTAMA (Fixed) --- */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }} // Kurva animasi premium
        // mix-blend-difference adalah kunci agar warna navbar kontras dengan background secara otomatis
        className="fixed top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-50 pointer-events-auto mix-blend-difference text-white"
      >
        <div className="font-black text-2xl tracking-tighter cursor-pointer">
          ATLAS.
        </div>

        {/* Custom Hamburger Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="group flex flex-col gap-[6px] cursor-pointer p-2"
        >
          {/* Garis atas */}
          <div className="w-8 h-[2px] bg-white transition-all duration-300 group-hover:w-10"></div>
          {/* Garis bawah (sedikit lebih pendek, memanjang saat dihover) */}
          <div className="w-6 h-[2px] bg-white transition-all duration-300 group-hover:w-10 self-end"></div>
        </button>
      </motion.nav>

      {/* --- LAYER 2: FULL-SCREEN OVERLAY MENU --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            // Animasi membelah layar (Clip Path Polygon)
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-stone-950 text-white p-6 md:p-10 flex flex-col justify-between"
          >
            {/* Header Menu */}
            <div className="flex justify-between items-center">
              <div className="font-black text-2xl tracking-tighter text-stone-500">
                ATLAS.
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-white transition-colors text-lg font-bold tracking-widest uppercase flex items-center gap-2 group"
              >
                Tutup
                <div className="relative w-8 h-8 rounded-full border border-stone-500 flex items-center justify-center group-hover:border-white transition-colors">
                  <span className="absolute w-3 h-[2px] bg-current rotate-45"></span>
                  <span className="absolute w-3 h-[2px] bg-current -rotate-45"></span>
                </div>
              </button>
            </div>

            {/* Menu Links Raksasa */}
            <div className="flex flex-col gap-2 md:gap-4 mt-auto mb-auto">
              {menuItems.map((item, i) => (
                <div key={item.title} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    // Teks muncul dari bawah ke atas secara bergantian (stagger)
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "100%", opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + i * 0.1,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                    className="text-5xl md:text-8xl font-black tracking-tighter text-stone-300 hover:text-orange-500 hover:translate-x-4 transition-all duration-300 inline-block"
                  >
                    {item.title}
                  </motion.a>
                </div>
              ))}
            </div>

            {/* Footer Menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col md:flex-row justify-between text-stone-500 font-medium text-sm md:text-base border-t border-stone-800 pt-6"
            >
              <p className="mb-4 md:mb-0">
                Tidak ada ruang untuk ego. Mulai hari ini.
              </p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">
                  INSTAGRAM
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  YOUTUBE
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  TIKTOK
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
