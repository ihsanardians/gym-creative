import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const values = [
  {
    title: "01. KONSISTENSI",
    desc: "Bakat tidak ada artinya tanpa repetisi. Kami menyediakan lingkungan di mana alasan tidak berlaku.",
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "02. KOMUNITAS PENDORONG",
    desc: "Anda adalah rata-rata dari 5 orang di sekitar Anda. Kelilingi diri Anda dengan mereka yang menuntut standar tinggi.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "03. REKAYASA BIOMEKANIK",
    desc: "Peralatan kami bukan sekadar besi. Setiap sudut dan tuas diukur untuk isolasi otot maksimal tanpa risiko cedera.",
    img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Philosophy() {
  const targetRef = useRef(null);

  // Menggunakan scroll dari container yang tingginya 300vh
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Mengubah scroll vertikal (0 - 1) menjadi pergeseran horizontal sumbu X (0% ke -65%)
  // Sesuaikan nilai -65% jika konten kurang atau lebih panjang
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    // Section ini tingginya 3x lipat layar agar pengguna punya banyak waktu untuk scroll
    <section ref={targetRef} className="relative h-[300vh] bg-stone-100">
      {/* Kontainer ini yang akan "terkunci" (sticky) di layar */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Teks Latar Belakang (Watermark) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <h2 className="text-[25vw] font-black tracking-tighter whitespace-nowrap">
            NO EXCUSES
          </h2>
        </div>

        {/* Konten yang bergerak ke samping */}
        <motion.div
          style={{ x }}
          className="flex gap-10 md:gap-20 px-6 md:px-32 w-max items-center"
        >
          {/* Judul Pembuka */}
          <div className="w-[80vw] md:w-[40vw] flex-shrink-0">
            <h2 className="text-5xl md:text-7xl font-extrabold text-stone-900 tracking-tighter mb-6">
              BUKAN UNTUK SEMUA ORANG.
            </h2>
            <p className="text-stone-600 text-lg md:text-xl font-medium max-w-md">
              ATLAS dibangun untuk mereka yang menganggap latihan bukan sekadar
              hobi, melainkan gaya hidup. Ini adalah filosofi kami.
            </p>
          </div>

          {/* Kartu Filosofi */}
          {values.map((item, idx) => (
            <div
              key={idx}
              className="w-[85vw] md:w-[50vw] h-[60vh] md:h-[70vh] flex flex-col justify-between p-8 md:p-12 bg-stone-900 text-stone-50 flex-shrink-0 rounded-2xl relative overflow-hidden group"
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity duration-500 grayscale"
              />
              <div className="relative z-10">
                <h3 className="text-3xl md:text-5xl font-bold mb-4">
                  {item.title}
                </h3>
              </div>
              <div className="relative z-10 max-w-md">
                <p className="text-stone-300 text-lg md:text-xl leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Spasi Akhir agar kartu terakhir tidak mentok di kanan */}
          <div className="w-[10vw] flex-shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}
