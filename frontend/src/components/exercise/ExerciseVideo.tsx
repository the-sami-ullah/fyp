import React, { useState, useRef } from 'react';
import './ExerciseVideo.css';

interface ExerciseVideoProps {
  klGrade: number; // 1-4
  exerciseType: 'warmup' | 'strength' | 'flexibility';
}

const ExerciseVideo: React.FC<ExerciseVideoProps> = ({ klGrade, exerciseType }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Map exercise type to video filename
  const getVideoPath = () => {
    const typeMap = {
      warmup: 'warmup',
      strength: 'exercise1',
      flexibility: 'exercise2'
    };
    return `/videos/exercises/kl${klGrade}/${typeMap[exerciseType]}.mp4`;
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="exercise-video-container">
      <video
        ref={videoRef}
        className="exercise-video"
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => setIsPlaying(false)}
        controls
      >
        <source src={getVideoPath()} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      <div className="video-controls">
        <button className="play-pause-btn" onClick={handlePlayPause}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="duration-label">
          {videoRef.current ? 
            `${Math.floor(videoRef.current.currentTime)}s / ${Math.floor(videoRef.current.duration)}s` : 
            '0s / 0s'}
        </span>
      </div>
    </div>
  );
};

export default ExerciseVideo;