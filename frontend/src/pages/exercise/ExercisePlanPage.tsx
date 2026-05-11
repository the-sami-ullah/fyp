export {};

import React, { useState, useEffect } from 'react';
import { WeeklyCalendar } from '../../components/exercise/WeeklyCalendar/WeeklyCalendar';
import { ExerciseLibrary } from '../../components/exercise/ExerciseLibrary/ExerciseLibrary';
import { PainLevelChart } from '../../components/exercise/ProgressCharts/PainLevelChart';
import { CompletionRateChart } from '../../components/exercise/ProgressCharts/CompletionRateChart';
import { AchievementBadges } from '../../components/exercise/AchievementBadges/AchievementBadges';
import { exerciseApi, Exercise, ExerciseProgress } from '../../api/exerciseApi';
import { patientApi, ExercisePlan, Badge } from '../../api/patientApi';
import './ExercisePlanPage.css';

export const ExercisePlanPage: React.FC = () => {
  const [currentPlan, setCurrentPlan] = useState<ExercisePlan | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [statistics, setStatistics] = useState<ExerciseProgress[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'plan' | 'library' | 'progress'>('plan');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [plan, exList, stats, bgs] = await Promise.all([
        patientApi.getCurrentPlan(),
        exerciseApi.getAllExercises(),
        exerciseApi.getStatistics(),
        patientApi.getBadges(),
      ]);
      setCurrentPlan(plan);
      setExercises(exList);
      setStatistics(stats);
      setBadges(bgs);
    } catch (err) {
      console.error('Failed to load exercise data:', err);
      setError('Unable to load your exercise plan. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleComplete = async (dailyExerciseId: string, completed: boolean) => {
    try {
      await exerciseApi.completeExercise(dailyExerciseId);
      loadData(); // Reload to refresh data
    } catch (err: any) {
      console.error('Failed to update progress:', err);
      if (err.response && err.response.status === 400) {
        alert("Failed to complete exercise: " + (err.response.data.error || "Bad Request"));
      } else if (err.response && err.response.status === 404) {
        alert("Failed to complete exercise: " + (err.response.data.error || "Not Found"));
      } else {
        alert("Failed to mark exercise as completed.");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="exercise-loading">
        <div className="spinner"></div>
        <p>Loading your exercise plan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="exercise-error">
        <p>{error}</p>
        <button onClick={loadData}>Retry</button>
      </div>
    );
  }

  if (currentPlan?.isSurgeryGuidance) {
    return (
      <div className="exercise-page">
        <div className="page-header">
          <h1>Medical Guidance</h1>
          <p>Important instructions for advanced Osteoarthritis (KL-4)</p>
        </div>
        
        <div className="surgery-guidance-card">
          <div className="guidance-icon">⚠️</div>
          <h2>Surgical Consultation Recommended</h2>
          <p>{currentPlan.message}</p>
          <div className="recommendations-list">
            <h3>Recommendations:</h3>
            <ul>
              {currentPlan.recommendations?.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>
          <button className="action-btn" onClick={() => window.location.href = '/contact'}>
            Message Orthopedic Specialist
          </button>
        </div>
      </div>
    );
  }

  const overallCompletion = statistics.length > 0
    ? Math.round(statistics.reduce((acc, day) => acc + (day.completedCount / day.totalCount) * 100, 0) / statistics.length)
    : 0;

  return (
    <div className="exercise-page">
      <div className="page-header">
        <div>
          <h1>{currentPlan?.title || 'Exercise Plan'}</h1>
          <p>Personalized knee osteoarthritis exercise program</p>
        </div>
        <div className="header-stats">
          <div className="stat-card">
            <span className="stat-icon">🏃</span>
            <div>
              <div className="stat-value">{overallCompletion}%</div>
              <div className="stat-label">Weekly Completion</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">👑</span>
            <div>
              <div className="stat-value">
                {badges.filter(a => a.earned).length}/{badges.length}
              </div>
              <div className="stat-label">Badges Earned</div>
            </div>
          </div>
        </div>
      </div>

      <div className="badges-row">
        {badges.filter(b => b.earned).map(badge => (
          <div key={badge.id} className="badge-item" title={badge.description}>
            <span className="badge-icon">{badge.icon}</span>
            <span className="badge-title">{badge.title}</span>
          </div>
        ))}
      </div>

      <div className="exercise-tabs">
        <button 
          className={`tab-btn ${activeTab === 'plan' ? 'active' : ''}`}
          onClick={() => setActiveTab('plan')}
        >
          📅 Weekly Plan
        </button>
        <button 
          className={`tab-btn ${activeTab === 'library' ? 'active' : ''}`}
          onClick={() => setActiveTab('library')}
        >
          📚 Exercise Library
        </button>
        <button 
          className={`tab-btn ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          📊 Progress Tracking
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'plan' && currentPlan && (
          <WeeklyCalendar 
            plan={
              (currentPlan as any).weeks && (currentPlan as any).weeks.length > 0
                ? {
                    weekStart: new Date().toISOString().split('T')[0],
                    days: (currentPlan as any).weeks[0].days.map((d: any) => ({
                        date: "", 
                        dayLabel: d.dayLabel,
                        exercises: d.exerciseIds?.map((id: string, idx: number) => ({
                            id: id,
                            exerciseId: id,
                            name: d.exerciseNames?.[idx] || "Exercise",
                            duration: 15,
                            completed: false
                        })) || []
                    }))
                  }
                : (currentPlan as any)
            } 
            onToggleComplete={handleToggleComplete}
          />
        )}
        
        {activeTab === 'library' && (
          <ExerciseLibrary exercises={exercises} />
        )}
        
        {activeTab === 'progress' && (
          <div className="progress-section">
            <div className="charts-grid">
              <PainLevelChart data={statistics} />
              <CompletionRateChart data={statistics} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};