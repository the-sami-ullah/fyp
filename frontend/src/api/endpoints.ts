export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    GET_PROFILE: '/auth/profile',
    UPDATE_PROFILE: '/auth/profile',
  },
  
  // Image endpoints (for Phase 2)
  // Image endpoints
  IMAGES: {
    UPLOAD: '/upload',
    UPLOAD_XRAY: '/upload/xray',
    GET_ALL: '/images',
    GET_BY_ID: '/images/:id',
    DELETE: '/images/:id',
    PREPROCESS: '/preprocess',
  },
  
  // Prediction/Analysis endpoints
  PREDICTION: {
    ANALYZE: '/analysis/predict',
    GET_RESULT: '/analysis/:id',
    GET_HISTORY: '/analysis/history',
  },

  // Staff endpoints
  STAFF: {
    DOCTOR_DASHBOARD: '/doctor/dashboard',
    RESEARCHER_DASHBOARD: '/researcher/dashboard',
  },
  
  // Synthetic endpoints (for Phase 3)
  SYNTHETIC: {
    GENERATE: '/synthetic/generate',
    GET_GALLERY: '/synthetic',
    GET_METRICS: '/synthetic/metrics',
    COMPARE: '/synthetic/compare',
  },
  
  // Exercise endpoints
  EXERCISE: {
    GET_ALL: '/exercises',
    GET_BY_GRADE: '/exercises/grade/:grade',
    GET_BY_ID: '/exercises/:id',
    GET_PLAN: '/exercises/plan',
    UPDATE_PROGRESS: '/exercises/progress',
    COMPLETE: '/exercises/:id/complete',
    GET_STATS: '/exercises/stats',
  },
  
  // Patient endpoints
  PATIENT: {
    GET_PROFILE: '/patient/profile',
    GET_DASHBOARD: '/patient/dashboard',
    GET_CURRENT_PLAN: '/patient/plan/current',
    GET_PAIN_PROGRESS: '/patient/progress/pain',
    GET_BADGES: '/patient/badges',
  },
  
  // Reports endpoints (for Phase 4)
  REPORTS: {
    GENERATE: '/reports/generate',
    DOWNLOAD: '/reports/download/:id',
    GET_ALL: '/reports',
  },
  
  // Admin endpoints (for Phase 4)
  ADMIN: {
    USERS: '/admin/users',
    USER_BY_ID: '/admin/users/:id',
    METRICS: '/admin/metrics',
    AUDIT_LOGS: '/admin/audit-logs',
    MODELS: '/admin/models',
    SYSTEM_HEALTH: '/admin/health',
  },
};