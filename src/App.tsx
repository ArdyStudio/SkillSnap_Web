import { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link,
  useNavigate
} from 'react-router-dom';
import { 
  Search, 
  BookOpen, 
  LayoutDashboard, 
  User, 
  Menu, 
  X,
  PlayCircle,
  Clock,
  BarChart,
  Bookmark as BookmarkIcon,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User as FirebaseUser } from 'firebase/auth';

// Pages and Components (we'll define them below or in separate files)
import Home from './pages/Home';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const login = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider);
  };

  const logout = () => signOut(auth);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        {/* Navbar */}
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-blue-600">
              <div className="rounded-lg bg-blue-600 p-1.5 text-white">
                <PlayCircle size={24} />
              </div>
              SkillSnap
            </Link>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-8 md:flex">
              <Link to="/courses" className="text-sm font-medium hover:text-blue-600 transition-colors">Courses</Link>
              {user && <Link to="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">Dashboard</Link>}
              
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <img src={user.photoURL || ''} alt="" className="h-8 w-8 rounded-full border border-slate-200" />
                    <span className="text-sm font-medium">{user.displayName}</span>
                  </div>
                  <button onClick={logout} className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200 transition-colors">
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={login}
                  className="rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95"
                >
                  Mulai Belajar
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute inset-x-0 top-full border-b border-slate-200 bg-white p-4 shadow-xl md:hidden"
              >
                <div className="flex flex-col gap-4">
                  <Link to="/courses" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 text-lg font-medium">Courses</Link>
                  {user && <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 text-lg font-medium">Dashboard</Link>}
                  {user ? (
                    <button onClick={() => { logout(); setIsMenuOpen(false); }} className="flex items-center gap-2 border-t pt-4 text-red-600 font-medium">
                      <LogOut size={20} /> Logout
                    </button>
                  ) : (
                    <button onClick={() => { login(); setIsMenuOpen(false); }} className="w-full rounded-xl bg-blue-600 py-3 text-lg font-semibold text-white">
                      Login
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
              <div className="col-span-1 md:col-span-2">
                <div className="mb-4 flex items-center gap-2 text-xl font-bold text-blue-600">
                  <PlayCircle size={24} /> ArdyStudio
                </div>
                <p className="max-w-xs text-slate-500">
                  Platform microlearning untuk belajar skill baru hanya dalam 5-10 menit. Belajar cepat, praktik cerdas.
                </p>
              </div>
              <div>
                <h4 className="mb-4 font-bold uppercase tracking-wider text-slate-400">Platform</h4>
                <ul className="space-y-2 text-slate-600">
                  <li><Link to="/courses" className="hover:text-blue-600 transition-colors">Semua Course</Link></li>
                  <li><Link to="/courses" className="hover:text-blue-600 transition-colors">Kategori</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-bold uppercase tracking-wider text-slate-400">Hubungi Kami</h4>
                <p className="text-slate-600">Email: support@ardystudio.com</p>
              </div>
            </div>
            <div className="mt-12 border-t border-slate-100 pt-8 text-center text-sm text-slate-400">
              © 2024 ArdyStudio. Built for rapid learning.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
