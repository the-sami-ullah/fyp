export {};

import React, { useState } from 'react';
import { Exercise } from '../../../api/exerciseApi';
import './ExerciseLibrary.css';

interface ExerciseLibraryProps {
  exercises: Exercise[];
}

export const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({ exercises }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterImpact, setFilterImpact] = useState<string>('all');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = (exercises || []).filter(exercise => {
    if (!exercise) return false;
    const name = exercise.name || (exercise as any).displayName || '';
    const description = exercise.description || '';
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'all' || exercise.difficulty === filterDifficulty;
    const matchesImpact = filterImpact === 'all' || exercise.impact === filterImpact;
    return matchesSearch && matchesDifficulty && matchesImpact;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return '#10B981';
      case 'Intermediate': return '#F59E0B';
      case 'Advanced': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Low': return '#10B981';
      case 'Medium': return '#F59E0B';
      case 'High': return '#EF4444';
      default: return '#6B7280';
    }
  };

  return (
    <div className="exercise-library">
      <div className="library-header">
        <h3>Exercise Library</h3>
        <p>Browse evidence-based exercises for knee osteoarthritis</p>
      </div>

      <div className="filters-section">
        <input
          type="text"
          placeholder="🔍 Search exercises..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <div className="filter-group">
          <select value={filterDifficulty} onChange={(e) => setFilterDifficulty(e.target.value)} className="filter-select">
            <option value="all">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select value={filterImpact} onChange={(e) => setFilterImpact(e.target.value)} className="filter-select">
            <option value="all">All Impact Levels</option>
            <option value="Low">Low Impact</option>
            <option value="Medium">Medium Impact</option>
            <option value="High">High Impact</option>
          </select>
        </div>
      </div>

      <div className="exercises-grid">
        {filteredExercises.map((exercise) => {
          const displayName = exercise.name || (exercise as any).displayName || (exercise as any).normalizedKey || 'Exercise';
          return (
            <div key={exercise.id} className="exercise-card" onClick={() => setSelectedExercise(exercise)}>
              <div className="exercise-icon">🏃</div>
              <div className="exercise-card-info">
                <h4>{displayName}</h4>
                <p>{exercise.description}</p>
                <div className="exercise-tags">
                  <span className="tag" style={{ background: `${getDifficultyColor(exercise.difficulty)}20`, color: getDifficultyColor(exercise.difficulty) }}>
                    {exercise.difficulty}
                  </span>
                  <span className="tag" style={{ background: `${getImpactColor(exercise.impact)}20`, color: getImpactColor(exercise.impact) }}>
                    {exercise.impact} Impact
                  </span>
                  <span className="tag">⏱️ {exercise.duration} min</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <div className="no-results">
          <p>No exercises found matching your criteria</p>
        </div>
      )}

      {/* Exercise Modal */}
      {selectedExercise && (
        <div className="modal-overlay" onClick={() => setSelectedExercise(null)}>
          <div className="exercise-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedExercise(null)}>✕</button>
            <h3>{selectedExercise.name || (selectedExercise as any).displayName || 'Exercise Details'}</h3>
            <p className="exercise-desc">{selectedExercise.description}</p>
            
            <div className="exercise-media">
              {selectedExercise.videoUrl ? (
                <iframe
                  src={selectedExercise.videoUrl}
                  width="100%"
                  height="315"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={selectedExercise.name}
                  className="exercise-video"
                ></iframe>
              ) : (
                <div className="no-video-placeholder">
                  <p>Video guidance coming soon</p>
                </div>
              )}
            </div>

            <div className="exercise-details">
              <div className="detail">
                <span>⏱️ Duration</span>
                <strong>{selectedExercise.duration} minutes</strong>
              </div>
              <div className="detail">
                <span>📊 Difficulty</span>
                <strong style={{ color: getDifficultyColor(selectedExercise.difficulty) }}>{selectedExercise.difficulty}</strong>
              </div>
              <div className="detail">
                <span>💪 Impact</span>
                <strong style={{ color: getImpactColor(selectedExercise.impact) }}>{selectedExercise.impact}</strong>
              </div>
              <div className="detail">
                <span>🎯 Target Area</span>
                <strong>{selectedExercise.targetArea}</strong>
              </div>
            </div>

            <div className="instructions">
              <h4>Instructions</h4>
              <ol>
                {selectedExercise.instructions?.map((instruction, i) => (
                  <li key={i}>{instruction}</li>
                )) || <li>Follow guided video for instructions.</li>}
              </ol>
            </div>

            <div className="benefits">
              <h4>Benefits</h4>
              <ul>
                {selectedExercise.benefits?.map((benefit, i) => (
                  <li key={i}>✓ {benefit}</li>
                )) || <li>✓ Improved joint health</li>}
              </ul>
            </div>

            <button className="add-to-plan-btn">+ Add to My Plan</button>
          </div>
        </div>
      )}
    </div>
  );
};