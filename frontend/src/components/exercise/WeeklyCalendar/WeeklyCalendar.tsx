export {};

import React, { useState } from 'react';
import { WeeklyPlan, DailyExercise } from '../../../api/exerciseApi';
import toast from 'react-hot-toast';
import './WeeklyCalendar.css';

interface WeeklyCalendarProps {
  plan: any; // Can be WeeklyPlan or ExercisePlan
  onToggleComplete: (dailyExerciseId: string, completed: boolean) => void;
}

export const WeeklyCalendar: React.FC<WeeklyCalendarProps> = ({ 
  plan, 
  onToggleComplete 
}) => {
  const [selectedDay, setSelectedDay] = useState<any>(null);

  const getDayName = (day: any) => {
    if (day.date) {
        const date = new Date(day.date);
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    }
    return day.dayLabel;
  };

  const getDayNumber = (day: any) => {
    if (day.date) {
        const date = new Date(day.date);
        return date.getDate();
    }
    return "";
  };

  const getCompletionPercentage = (day: any) => {
    if (day.exercises) {
        const completed = day.exercises.filter((e: any) => e.completed).length;
        return (completed / day.exercises.length) * 100;
    }
    return 0;
  };

  const isToday = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateStr === today;
  };

  return (
    <div className="weekly-calendar">
      <div className="calendar-header">
        <h3>Weekly Exercise Plan</h3>
        <span>Week of {plan?.weekStart ? new Date(plan.weekStart).toLocaleDateString() : new Date().toLocaleDateString()}</span>
      </div>

      <div className="calendar-grid">
        {(plan?.days || []).map((day: any, index: number) => {
          const completion = getCompletionPercentage(day);
          const isCurrentDay = isToday(day.date);
          
          return (
            <div 
              key={index} 
              className={`calendar-day ${isCurrentDay ? 'today' : ''} ${(selectedDay === day.date || selectedDay === day.dayLabel) ? 'selected' : ''}`}
              onClick={() => setSelectedDay(selectedDay === (day.date || day.dayLabel) ? null : (day.date || day.dayLabel))}
            >
              <div className="day-header">
                <span className="day-name">{getDayName(day)}</span>
                <span className="day-number">{getDayNumber(day)}</span>
              </div>
              <div className="day-progress">
                {(!day.exercises || day.exercises.length === 0) ? (
                  <div className="progress-circle" style={{ background: '#E6F7E6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: 'none' }}>
                    🧘‍♀️
                  </div>
                ) : (
                  <div className="progress-circle" style={{ 
                    background: `conic-gradient(#10B981 0deg ${completion * 3.6}deg, #E5E7EB ${completion * 3.6}deg 360deg)` 
                  }}>
                    <div className="progress-inner">
                      <span>{Math.round(completion)}%</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="exercise-count">
                {(!day.exercises || day.exercises.length === 0) ? (
                  <span style={{ color: '#065F46', fontWeight: 600, background: '#D1FAE5', padding: '4px 12px', borderRadius: '12px', fontSize: '12px' }}>Rest Day</span>
                ) : (
                  `${day.exercises?.filter((e: any) => e.completed).length || 0}/${day.exercises?.length || 0} exercises`
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Day Details */}
      {selectedDay && (
        <div className="selected-day-details">
          <div className="details-header">
            <h4>{isNaN(Date.parse(selectedDay)) ? selectedDay : new Date(selectedDay).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h4>
            <button className="close-details" onClick={() => setSelectedDay(null)}>✕</button>
          </div>
          <div className="exercises-list">
            {(() => {
              const dayData = plan?.days?.find((d: any) => (d.date || d.dayLabel) === selectedDay);
              if (!dayData?.exercises || dayData.exercises.length === 0) {
                return (
                  <div className="rest-day-message" style={{
                    textAlign: 'center',
                    padding: '40px 20px',
                    background: 'linear-gradient(135deg, #E6F7E6 0%, #D1FAE5 100%)',
                    borderRadius: '16px',
                    color: '#065F46',
                    marginTop: '10px'
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🧘‍♀️</div>
                    <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Rest Day</h3>
                    <p style={{ fontSize: '14px', opacity: 0.9, lineHeight: '1.5' }}>
                      Take it easy today! Rest is just as important as exercise for your joint recovery. 
                      Stay hydrated and listen to your body.
                    </p>
                  </div>
                );
              }
              return dayData.exercises.map((exercise: any) => (
                <div key={exercise.id} className={`exercise-row ${exercise.completed ? 'completed' : ''}`}>
                  <div className="exercise-time">{exercise.scheduledTime || '09:00'}</div>
                  <div className="exercise-info" onClick={() => {
                      toast('You can find the exercise video in exercise library.', { icon: 'ℹ️' });
                  }} style={{ cursor: 'pointer' }}>
                    <div className="exercise-name" style={{ color: '#2563EB', textDecoration: 'underline' }}>{exercise.name || exercise.exercise?.name}</div>
                    <div className="exercise-duration">⏱️ {exercise.duration || exercise.exercise?.duration} min</div>
                  </div>
                  <label className="exercise-checkbox">
                    <input
                      type="checkbox"
                      checked={exercise.completed}
                      onChange={(e) => onToggleComplete(exercise.id, e.target.checked)}
                    />
                    <span>{exercise.completed ? '✓ Done' : 'Mark Complete'}</span>
                  </label>
                </div>
              ));
            })()}
          </div>
        </div>
      )}
    </div>
  );
};