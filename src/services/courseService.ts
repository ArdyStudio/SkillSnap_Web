import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  query, 
  where,
  addDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/errorHandlers';
import { Course } from '../types';

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    const path = 'courses';
    try {
      const snapshot = await getDocs(collection(db, path));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  async getCourseById(id: string): Promise<Course | null> {
    const path = `courses/${id}`;
    try {
      const docRef = doc(db, 'courses', id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return { id: snapshot.id, ...snapshot.data() } as Course;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async getUserProgress(userId: string) {
    const path = `users/${userId}/progress`;
    try {
      const snapshot = await getDocs(collection(db, 'users', userId, 'progress'));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  }
};
