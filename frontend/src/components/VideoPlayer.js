import React, { useState, useRef } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ show, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(null);
  const [useProxy, setUseProxy] = useState(false);
  const videoRef = useRef(null);

  if (!show) return null;

  const getVideoUrl = () => {
    if (useProxy && show.videoUrl) {
      const proxyUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/proxy-video?url=${encodeURIComponent(show.videoUrl)}`;
      console.log('Using proxy URL:', proxyUrl);
      return proxyUrl;
    }
    return show.videoUrl;
  };

  const handlePlayClick = () => {
    console.log('Play clicked, video URL:', show.videoUrl);
    console.log('Using proxy:', useProxy);
    setIsPlaying(true);
  };

  const handleVideoError = (error) => {
    console.error('Video playback error:', error);
    if (!useProxy) {
      console.log('Attempting to load via proxy...');
      setUseProxy(true);
    } else {
      setVideoError('Unable to play video. Please try again.');
    }
  };

  const handleVideoLoad = () => {
    console.log('Video loaded successfully');
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.error('Auto-play failed:', err));
    }
  };

  return (
    <div className="video-player-modal">
      <div className="video-player-container">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="video-wrapper">
          {!isPlaying && (
            <div className="poster-container">
              <img 
                src={show.poster || show.bannerImage} 
                alt={show.title} 
                className="poster-image" 
              />
              <button 
                className="play-overlay-btn"
                onClick={handlePlayClick}
                title="Click to play video"
              >
                ▶
              </button>
            </div>
          )}
          {isPlaying && (
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              {videoError && (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#000',
                  color: '#fff',
                  fontSize: '18px',
                  flexDirection: 'column',
                  gap: '20px'
                }}>
                  <div>{videoError}</div>
                  <button 
                    onClick={() => {
                      setVideoError(null);
                      setIsPlaying(false);
                    }}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#e50914',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '16px'
                    }}
                  >
                    Close
                  </button>
                </div>
              )}
              {!videoError && (
                <video
                  ref={videoRef}
                  controls
                  autoPlay
                  style={{ width: '100%', height: '100%' }}
                  onError={handleVideoError}
                  onLoadedMetadata={handleVideoLoad}
                  onLoadedData={() => console.log('Video data loaded')}
                  crossOrigin="anonymous"
                >
                  <source src={getVideoUrl()} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          )}
        </div>

        <div className="video-info">
          <h2>{show.title}</h2>
          <p>{show.description}</p>
          <div className="video-meta">
            <span>⏱️ {show.duration} mins</span>
            <span>🎬 {show.director}</span>
            <span>⭐ {show.rating.toFixed(1)}/10</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
