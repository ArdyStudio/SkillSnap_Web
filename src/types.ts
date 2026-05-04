export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  duration: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  description: string;
  videoUrl?: string;
  instructor: string;
  createdAt: string;
}

export interface UserProgress {
  courseId: string;
  completed: boolean;
  progress: number;
  lastAccessed: string;
}

export interface Bookmark {
  courseId: string;
  createdAt: string;
}
