import axiosClient from './axiosConfig';
import { API_ENDPOINTS } from './endpoints';

export interface PatientProfile {
    id: string;
    name: string;
    email: string;
    role: string;
    klGrade: number;
    avatar?: string;
    joinedAt?: string;
}

export interface PainTrend {
    day: string;
    level: number;
}

export interface PatientDashboardData {
    klGrade: number;
    compliance: number;
    streak: number;
    painTrend: PainTrend[];
    painTrendPercentage?: string;
    totalAnalyses: number;
    upcomingExercises: number;
    exercises?: any[];
}

export interface ExercisePlan {
    id: string;
    grade: number;
    title: string;
    isSurgeryGuidance?: boolean;
    message?: string;
    recommendations?: string[];
    weeks: {
        week: number;
        days: {
            dayLabel: string;
            isRestDay: boolean;
            exerciseIds?: string[];
            exerciseNames?: string[];
            note?: string;
        }[];
    }[];
}

export interface Badge {
    id: string;
    title: string;
    description: string;
    icon: string;
    earned: boolean;
    earnedAt?: string;
}

export const patientApi = {
    getProfile: async (): Promise<PatientProfile> => {
        const response = await axiosClient.get(API_ENDPOINTS.PATIENT.GET_PROFILE);
        return response.data;
    },

    getDashboard: async (): Promise<PatientDashboardData> => {
        const response = await axiosClient.get(API_ENDPOINTS.PATIENT.GET_DASHBOARD);
        return response.data;
    },

    getCurrentPlan: async (): Promise<ExercisePlan> => {
        const response = await axiosClient.get(API_ENDPOINTS.PATIENT.GET_CURRENT_PLAN);
        return response.data;
    },

    getBadges: async (): Promise<Badge[]> => {
        const response = await axiosClient.get(API_ENDPOINTS.PATIENT.GET_BADGES);
        return response.data;
    },
};

export default patientApi;
