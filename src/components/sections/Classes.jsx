import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Data dummy untuk program ATLAS
const programs = [
  {
    id: "strength",
    title: "Strength Conditioning",
    subtitle: "Pondasi kekuatan absolut",
    desc: "Fokus pada angkatan compound (Squat, Bench, Deadlift) dengan presisi biomekanik untuk membangun kekuatan murni dan ketahanan sistem saraf.",
    img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
    gridClass: "md:col-span-2 md:row-span-2", // Card besar yang mendominasi grid
  },
  {
    id: "mobility",
    title: "Mobility & Flow",
    subtitle: "Fleksibilitas aktif",
    desc: "Meningkatkan rentang gerak (ROM) dan kelenturan sendi untuk mencegah cedera dan mengoptimalkan performa angkatan.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-1", // Card kecil
  },
  {
    id: "hiit",
    title: "Metabolic Engine",
    subtitle: "Kapasitas aerobik",
    desc: "Latihan interval intensitas tinggi yang dirancang untuk menguji batas ketahanan kardiovaskular Anda.",
    img: "https://images.unsplash.com/photo-1599058917212-97d14210c4f8?q=80&w=2069&auto=format&fit=crop",
    gridClass: "md:col-span-1 md:row-span-1", // Card kecil
  },
  {
    id: "hypertrophy",
    title: "Hypertrophy",
    subtitle: "Pahatan otot spesifik",
    desc: "Isolasi otot dengan volume terkontrol untuk estetika, simetri, dan peningkatan massa otot tanpa lemak.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    gridClass: "md:col-span-2 md:row-span-1", // Card lebar menyamping
  },
];

export default function Classes() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  return (
    <section className="relative w-full min-h-screen bg-stone-900 py-24 px-6 md:px-20 text-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4">
            DISIPLIN KAMI.
          </h2>
          <p className="text-stone-400 max-w-xl text-lg">
            Pilih jalur Anda. Setiap program dirancang dengan metrik yang
            terukur untuk memastikan Anda menembus batas maksimal.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {programs.map((prog) => (
            <motion.div
              key={prog.id}
              layoutId={`card-container-${prog.id}`}
              onClick={() => setSelectedProgram(prog)}
              className={`relative overflow-hidden bg-stone-800 cursor-pointer group rounded-xl ${prog.gridClass}`}
            >
              {/* Image Background */}
              <motion.img
                layoutId={`card-image-${prog.id}`}
                src={prog.img}
                alt={prog.title}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
              />

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.span
                  layoutId={`card-subtitle-${prog.id}`}
                  className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-2"
                >
                  {prog.subtitle}
                </motion.span>
                <motion.h3
                  layoutId={`card-title-${prog.id}`}
                  className="text-2xl md:text-4xl font-bold leading-tight"
                >
                  {prog.title}
                </motion.h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Modal (Morph Effect) */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-none">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm pointer-events-auto"
            />

            {/* The Expanded Card */}
            <motion.div
              layoutId={`card-container-${selectedProgram.id}`}
              className="relative w-full max-w-4xl h-[80vh] md:h-[600px] bg-stone-900 overflow-hidden flex flex-col md:flex-row pointer-events-auto rounded-2xl"
            >
              <motion.img
                layoutId={`card-image-${selectedProgram.id}`}
                src={selectedProgram.img}
                alt={selectedProgram.title}
                className="w-full md:w-1/2 h-64 md:h-full object-cover"
              />

              <div className="p-8 md:p-12 w-full md:w-1/2 flex flex-col justify-center bg-stone-900 border-l border-stone-800">
                <motion.span
                  layoutId={`card-subtitle-${selectedProgram.id}`}
                  className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4"
                >
                  {selectedProgram.subtitle}
                </motion.span>
                <motion.h3
                  layoutId={`card-title-${selectedProgram.id}`}
                  className="text-4xl md:text-5xl font-extrabold mb-6"
                >
                  {selectedProgram.title}
                </motion.h3>

                {/* Elemen yang muncul perlahan setelah morphing selesai */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-stone-300 text-lg leading-relaxed mb-8"
                >
                  {selectedProgram.desc}
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full w-max hover:bg-orange-600 transition-colors"
                >
                  Join {selectedProgram.title}
                </motion.button>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black transition-colors"
              >
                ✕
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
