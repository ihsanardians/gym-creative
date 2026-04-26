export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 md:py-24 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between h-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
          <div>
            <h4 className="text-stone-50 text-2xl font-bold mb-6">
              Mulai Transformasi Anda
            </h4>
            <p className="max-w-sm mb-8 text-stone-400">
              Bergabunglah dengan komunitas ATLAS. Jadwalkan kunjungan pertama
              Anda dan rasakan perbedaannya.
            </p>
            <button className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-colors">
              Daftar Member Sekarang
            </button>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-stone-50 font-bold mb-2">Navigasi</span>
              <a href="#" className="hover:text-orange-500 transition-colors">
                Program
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                Fasilitas
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                Testimoni
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-stone-50 font-bold mb-2">Sosial</span>
              <a href="#" className="hover:text-orange-500 transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                YouTube
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                TikTok
              </a>
            </div>
          </div>
        </div>

        {/* Tipografi Raksasa Penutup */}
        <div className="w-full border-t border-stone-800 pt-10 flex flex-col items-center">
          <h1 className="text-[20vw] md:text-[18vw] leading-none font-black text-stone-800 select-none tracking-tighter">
            ATLAS.
          </h1>
          <div className="w-full flex justify-between text-sm md:text-base mt-4">
            <span>© {new Date().getFullYear()} ATLAS Performance.</span>
            <span>All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
