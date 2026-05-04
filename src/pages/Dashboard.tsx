import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, User as FirebaseUser } from 'firebase/auth';
import { BookOpen, Clock, Award, Bookmark as BookmarkIcon, Play, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { UserProgress } from '../types';

export default function Dashboard({ user }: { user: FirebaseUser | null }) {
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const login = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider);
  };

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'users', user.uid, 'progress'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => doc.data() as UserProgress);
      setProgress(data);
      setLoading(false);
    }, (error) => {
      console.error("Error listening to progress:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (!user) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center p-4 text-center">
        <div className="mb-6 rounded-full bg-blue-50 p-6 text-blue-600">
          <BookOpen size={48} />
        </div>
        <h2 className="mb-2 text-3xl font-bold">Belum Login?</h2>
        <p className="mb-8 max-w-md text-slate-500">Silakan login terlebih dahulu untuk melihat progress belajarmu dan course yang kamu ikuti.</p>
        <button 
          onClick={login}
          className="rounded-2xl bg-blue-600 px-8 py-3 font-bold text-white shadow-lg shadow-blue-500/30 transition-all active:scale-95 hover:bg-blue-700"
        >
          Login dengan Google
        </button>
      </div>
    );
  }

  const enrolledCount = progress.length;
  const completedCount = progress.filter(p => p.completed).length;
  const totalMinutes = progress.reduce((acc, p) => acc + (p.completed ? 10 : 0), 0); // Mock value

  const userStats = [
    { icon: <BookOpen className="text-blue-600" />, label: "Courses", value: enrolledCount.toString() },
    { icon: <Clock className="text-orange-500" />, label: "Menit Belajar", value: totalMinutes.toString() },
    { icon: <Award className="text-purple-600" />, label: "Sertifikat", value: completedCount.toString() }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center justify-between">
          <div className="flex items-center gap-6">
            <img src={user.photoURL || ''} alt="" className="h-24 w-24 rounded-3xl border-4 border-white shadow-lg" />
            <div>
              <h1 className="mb-1 text-3xl font-extrabold tracking-tight">Halo, {user.displayName}! 👋</h1>
              <p className="text-slate-500 font-medium">Lanjutkan progress belajarmu hari ini.</p>
            </div>
          </div>
          <Link to="/courses" className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-blue-600 shadow-sm border border-slate-200 hover:bg-blue-50 transition-colors">
            Cari Skill Baru <ChevronRight size={18} />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {userStats.map((stat, i) => (
            <div key={i} className="flex items-center gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50">
                {stat.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-extrabold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Content Tabs-like sections */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Ongoing Courses */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">Sedang Dipelajari</h3>
            </div>
            <div className="space-y-4">
              {progress.length > 0 ? (
                progress.map((p, i) => (
                  <div key={i} className="flex items-center justify-between rounded-3xl bg-white p-6 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                        <Play size={20} fill="currentColor" />
                      </div>
                      <div>
                        <p className="font-bold">Course ID: {p.courseId}</p>
                        <div className="mt-1 h-2 w-32 rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-blue-600" style={{ width: `${p.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                    <button className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">Lanjut</button>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-400">
                  Belum ada course yang dimulai.
                </div>
              )}
            </div>
          </div>

          {/* Bookmarks */}
          <div className="lg:col-span-1">
             <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">Bookmark</h3>
            </div>
            <div className="space-y-4">
               <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 italic text-slate-400 text-center">
                 Daftar bookmark kosong.
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
