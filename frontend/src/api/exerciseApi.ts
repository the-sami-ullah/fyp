import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface Exercise {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  impact: 'Low' | 'Medium' | 'High';
  targetArea: 'Quadriceps' | 'Hamstrings' | 'Glutes' | 'Calf' | 'Full Leg';
  imageUrl?: string;
  videoUrl?: string;
  instructions: string[];
  benefits: string[];
}

export interface DailyExercise {
  id: string;
  exerciseId: string;
  exercise: Exercise;
  scheduledTime: string;
  completed: boolean;
  completedAt?: string;
  notes?: string;
}

export interface WeeklyPlan {
  weekStart: string;
  days: {
    date: string;
    exercises: DailyExercise[];
  }[];
}

export interface ExerciseProgress {
  date: string;
  completedCount: number;
  totalCount: number;
  painLevel?: number;
  notes?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
  achievedAt?: string;
  progress: number;
  target: number;
}

export const exerciseApi = {
  // Get all exercises
  getAllExercises: async (): Promise<Exercise[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.EXERCISE.GET_ALL);
    return response.data;
  },

  // Get exercises by grade
  getExercisesByGrade: async (grade: number): Promise<Exercise[]> => {
    const url = API_ENDPOINTS.EXERCISE.GET_BY_GRADE.replace(':grade', grade.toString());
    const response = await axiosClient.get(url);
    return response.data;
  },

  // Get weekly plan
  getWeeklyPlan: async (): Promise<WeeklyPlan> => {
    const response = await axiosClient.get(API_ENDPOINTS.EXERCISE.GET_PLAN);
    return response.data;
  },

  // Complete exercise
  completeExercise: async (id: string, notes?: string): Promise<void> => {
    const url = API_ENDPOINTS.EXERCISE.COMPLETE.replace(':id', id);
    await axiosClient.post(url, { notes });
  },

  // Get exercise statistics
  getStatistics: async (): Promise<ExerciseProgress[]> => {
    const response = await axiosClient.get(API_ENDPOINTS.EXERCISE.GET_STATS);
    return response.data;
  },

  // Get achievements
  getAchievements: async (): Promise<Achievement[]> => {
    const response = await axiosClient.get('/exercises/achievements');
    return response.data;
  },
};

export default exerciseApi;