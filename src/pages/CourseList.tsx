import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, BarChart, Play, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { courseService } from '../services/courseService';
import { Course } from '../types';

export default function CourseList() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    courseService.getAllCourses().then(data => {
      setCourses(data);
      setLoading(false);
    });
  }, []);

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight">Semua Course</h1>
          <p className="text-slate-500 text-lg">Pilih skill yang ingin kamu kuasai hari ini.</p>
        </div>

        {/* Search & Filter */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
            />
          </div>
          <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={18} /> Filter
          </button>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading ? (
            Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
          ) : filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div key={course.id}>
                <CourseCard course={course} />
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-xl text-slate-400">Tidak ada course yang ditemukan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-2xl hover:ring-blue-600/20"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="h-10 w-10 flex items-center justify-center rounded-full bg-white text-blue-600 shadow-xl">
             <Play size={20} fill="currentColor" />
          </div>
        </div>
        <div className="absolute top-3 left-3 rounded-lg bg-blue-600/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          {course.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-tight group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>
        
        <div className="mb-6 flex items-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-blue-500" />
            <span>{course.duration} menit</span>
          </div>
          <div className="flex items-center gap-1">
            <BarChart size={14} className="text-orange-500" />
            <span>{course.level}</span>
          </div>
        </div>

        <Link 
          to={`/courses/${course.id}`}
          className="block w-full rounded-xl bg-slate-50 py-3 text-center text-sm font-bold text-slate-900 transition-all hover:bg-blue-600 hover:text-white"
        >
          Mulai Belajar
        </Link>
      </div>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl bg-white border border-slate-100">
      <div className="aspect-video bg-slate-200"></div>
      <div className="p-6">
        <div className="mb-4 h-6 w-3/4 rounded-lg bg-slate-200"></div>
        <div className="mb-6 flex gap-4">
          <div className="h-4 w-16 rounded-lg bg-slate-100"></div>
          <div className="h-4 w-16 rounded-lg bg-slate-100"></div>
        </div>
        <div className="h-10 w-full rounded-xl bg-slate-100"></div>
      </div>
    </div>
  );
}
