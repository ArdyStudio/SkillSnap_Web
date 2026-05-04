import { motion } from 'motion/react';
import { ArrowRight, Zap, Target, MousePointer2, Search, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    {
      icon: <Clock className="text-blue-600" />,
      title: "Microlearning",
      desc: "Durasi singkat (5–10 menit) cocok untuk jadwal padat."
    },
    {
      icon: <Target className="text-blue-600" />,
      title: "Fokus Praktis",
      desc: "Bukan sekadar teori, langsung praktik ke inti materi."
    },
    {
      icon: <MousePointer2 className="text-blue-600" />,
      title: "Interface Simpel",
      desc: "Tampilan bersih dan minimalis agar kamu fokus belajar."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-4 inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-600 ring-1 ring-inset ring-blue-600/10">
              Baru: Belajar React dalam 8 Menit 🔥
            </span>
            <h1 className="mx-auto mb-6 max-w-4xl text-5xl font-extrabold tracking-tight md:text-7xl">
              Kuasai Skill Baru dalam <span className="text-blue-600 italic">10 Menit</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 md:text-xl">
              Platform microlearning untuk kamu yang sibuk butuh hasil nyata. Pilih kategori, tonton materinya, dan langsung praktikkan.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/courses"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-500/30 transition-all hover:bg-blue-700 active:scale-95 sm:w-auto"
              >
                Mulai Belajar Sekarang
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <div className="relative w-full max-w-sm sm:w-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari skill (e.g. Design, Coding)"
                  className="h-full w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 transition-all focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 sm:w-72"
                />
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Kenapa SkillSnap?</h2>
            <p className="text-slate-500 text-lg">Belajar lebih efektif dengan metode yang terbukti.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((f, i) => (
              <Link to="/courses" key={i} className="block group">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="h-full rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 transition-all group-hover:shadow-xl group-hover:-translate-y-2 group-hover:ring-blue-600/20"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {f.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold group-hover:text-blue-600 transition-colors">{f.title}</h3>
                  <p className="leading-relaxed text-slate-500">{f.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Kategori Populer</h2>
            <Link to="/courses" className="text-blue-600 font-semibold hover:underline">Lihat Semua</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {['Development', 'Design', 'Marketing', 'Business'].map((cat, i) => (
              <Link to="/courses" key={i} className="group cursor-pointer overflow-hidden rounded-2xl bg-white border border-slate-100 p-6 transition-all hover:border-blue-600">
                <p className="text-lg font-bold group-hover:text-blue-600 transition-colors">{cat}</p>
                <p className="text-sm text-slate-400">12+ Courses</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Inline Icon Helper removed as it's now imported
