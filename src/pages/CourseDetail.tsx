import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, BarChart, Bookmark, Play, Share2, CheckCircle, ChevronLeft } from 'lucide-react';
import { courseService } from '../services/courseService';
import { Course } from '../types';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      courseService.getCourseById(id).then(data => {
        setCourse(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!course) return <div className="flex min-h-screen items-center justify-center">Course not found.</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Header Bio */}
      <div className="border-b border-slate-100 bg-slate-50/50 py-8">
        <div className="container mx-auto px-4">
          <button 
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ChevronLeft size={16} /> Kembali
          </button>
          
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-600 uppercase tracking-wider">{course.category}</span>
                <div className="h-1 w-1 rounded-full bg-slate-300"></div>
                <span className="text-sm font-medium text-slate-500">Instructor: {course.instructor}</span>
              </div>
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-5xl">{course.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
                 <div className="flex items-center gap-2">
                   <Clock size={18} className="text-blue-500" /> {course.duration} Menit Belajar
                 </div>
                 <div className="flex items-center gap-2">
                   <BarChart size={18} className="text-orange-500" /> Level: {course.level}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-12 overflow-hidden rounded-3xl bg-black aspect-video shadow-2xl relative group">
               {/* Mock Video Player */}
               <img src={course.thumbnail} alt="" className="h-full w-full object-cover opacity-60" />
               <div className="absolute inset-0 flex items-center justify-center">
                 <button className="h-20 w-20 flex items-center justify-center rounded-full bg-white text-blue-600 shadow-2xl transition-transform hover:scale-110">
                   <Play size={32} fill="currentColor" />
                 </button>
               </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h2 className="text-2xl font-bold mb-4">Tentang Course Ini</h2>
              <p className="text-lg leading-relaxed text-slate-600 mb-8">
                {course.description || "Dalam course microlearning ini, kamu akan mempelajari inti dari skill ini secara cepat dan efektif. Dirancang untuk langsung dipraktikkan."}
              </p>
              
              <h3 className="text-xl font-bold mb-4">Apa yang akan kamu pelajari?</h3>
              <ul className="space-y-4">
                {[1, 2, 3].map(i => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span>Point pembelajaran utama ke-{i} yang sangat praktis untuk kebutuhan kerja.</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
             <div className="sticky top-28 space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="mb-6 flex items-center justify-between">
                    <p className="text-2xl font-bold">Gratis</p>
                    <button className="text-slate-400 hover:text-blue-600 transition-colors">
                      <Bookmark size={24} />
                    </button>
                  </div>
                  <Link 
                    to="/dashboard"
                    className="mb-4 block w-full rounded-2xl bg-blue-600 py-4 text-center text-lg font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 active:scale-95"
                  >
                    Mulai Sekarang
                  </Link>
                  <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 py-4 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                    <Share2 size={18} /> Bagikan
                  </button>
                  <p className="mt-6 text-center text-xs text-slate-400">
                    Akses penuh selamanya • Sertifikat selesai
                  </p>
                </div>

                <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-xl">
                  <h4 className="mb-2 text-xl font-bold">Butuh Bantuan?</h4>
                  <p className="mb-6 text-blue-100 opacity-90">Tanya mentor atau diskusikan dengan komunitas.</p>
                  <button className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-600">Gabung Komunitas</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
