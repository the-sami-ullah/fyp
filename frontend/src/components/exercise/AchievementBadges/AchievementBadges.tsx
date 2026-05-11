export {};

import React from 'react';
import { Achievement } from '../../../api/exerciseApi';
import './AchievementBadges.css';

interface AchievementBadgesProps {
  achievements: Achievement[];
}

export const AchievementBadges: React.FC<AchievementBadgesProps> = ({ achievements }) => {
  const earnedCount = achievements.filter(a => a.achieved).length;
  const totalCount = achievements.length;
  const progressPercent = (earnedCount / totalCount) * 100;

  return (
    <div className="achievement-section">
      <div className="achievement-header">
        <div>
          <h3>Achievements</h3>
          <p>Track your progress and earn badges</p>
        </div>
        <div className="achievement-progress">
          <div className="progress-circle-small">
            <svg viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
                strokeDasharray={`${progressPercent}, 100`}
              />
              <text x="18" y="22" textAnchor="middle" fontSize="8" fill="#1F2937" fontWeight="bold">
                {earnedCount}/{totalCount}
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="badges-grid">
        {achievements.map((achievement) => (
          <div key={achievement.id} className={`badge-card ${achievement.achieved ? 'earned' : 'locked'}`}>
            <div className="badge-icon">{achievement.icon}</div>
            <div className="badge-info">
              <h4>{achievement.title}</h4>
              <p>{achievement.description}</p>
              {achievement.achieved ? (
                <span className="badge-date">Earned {new Date(achievement.achievedAt!).toLocaleDateString()}</span>
              ) : (
                <div className="badge-progress">
                  <div className="progress-bar-small">
                    <div className="progress-fill-small" style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}></div>
                  </div>
                  <span>{achievement.progress}/{achievement.target}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};