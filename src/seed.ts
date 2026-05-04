import { db } from './lib/firebase';
import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';

const initialCourses = [
  {
    title: "React Fundamental: Component & Props",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    duration: 8,
    level: "Beginner",
    category: "Development",
    description: "Belajar dasar React dalam 8 menit. Kita akan bahas bagaimana membuat component dan mengirim data lewat props.",
    instructor: "Alex Rivai",
    createdAt: new Date().toISOString()
  },
  {
    title: "UI Design: Prinsip Typography",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
    duration: 5,
    level: "Beginner",
    category: "Design",
    description: "Rahasia UI yang clean ada pada typography. Pelajari aturan dasarnya hanya dalam 5 menit.",
    instructor: "Sarah Design",
    createdAt: new Date().toISOString()
  },
  {
    title: "Copywriting Menarik untuk Iklan",
    thumbnail: "https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=800&auto=format&fit=crop",
    duration: 7,
    level: "Intermediate",
    category: "Marketing",
    description: "Cara menulis headline yang bikin orang klik. Fokus pada teknik AIDA.",
    instructor: "Budi Copy",
    createdAt: new Date().toISOString()
  },
  {
    title: "Python Dasar: Loop & Logic",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    duration: 10,
    level: "Beginner",
    category: "Development",
    description: "Kuasai logika looping di Python tanpa pusing. Studi kasus nyata.",
    instructor: "Dev Master",
    createdAt: new Date().toISOString()
  }
];

export async function seedCourses() {
  const q = query(collection(db, 'courses'), limit(1));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
    console.log("Seeding initial courses...");
    for (const course of initialCourses) {
      await addDoc(collection(db, 'courses'), course);
    }
    console.log("Seeding complete!");
  }
}
