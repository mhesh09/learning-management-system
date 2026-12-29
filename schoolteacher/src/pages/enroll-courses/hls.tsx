import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import axios from 'axios';
import { videoProgressUpdate } from '../../utils/queries';

interface HLSPlayerProps {
  videoId: number;
  src: string;
  poster?: string;
}

const HLSPlayer: React.FC<HLSPlayerProps> = ({ videoId, src, poster }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [duration, setDuration] = useState<number>(0);

  const getAuthToken = () => localStorage.getItem('access');

  // ✅ memoized API call (prevents recreation)
  const updateProgress = useCallback(async (watchedSeconds: number) => {
    if (!videoId || !duration) return;

    videoProgressUpdate({
          video_id: videoId,
          watched_seconds: Math.floor(watchedSeconds),
          total_duration: Math.floor(duration),
    })
    
  }, [videoId, duration]);

  // ✅ load progress
  const loadSavedProgress = useCallback(async () => {
    if (!videoRef.current || !duration) return;

    try {
      const res = await axios.get(`/api/video/progress/${videoId}/`, {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      });

      const saved = res.data?.watched_seconds ?? 0;

      if (saved > 0 && saved < duration - 1) {
        videoRef.current.currentTime = saved;
      }
    } catch {
      // silent fail (no progress)
    }
  }, [videoId, duration]);

  // ✅ metadata handler
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  // ✅ load saved progress AFTER duration is set
  useEffect(() => {
    if (duration > 0) {
      loadSavedProgress();
    }
  }, [duration, loadSavedProgress]);

  // ✅ interval handling (clean + no duplication)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    intervalRef.current = setInterval(() => {
      if (!video.paused && video.currentTime > 0) {
        updateProgress(video.currentTime);
      }
    }, 10000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // final save
      if (video.currentTime > 0) {
        updateProgress(video.currentTime);
      }
    };
  }, [updateProgress]);

  // ✅ HLS setup (with better cleanup)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  if (!src) {
    return (
      <div style={emptyStateStyle}>
        🎬 No video available
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      controls
      // poster={poster}
      style={{
      width: "100%",
      height: "100%",
      display: "block",
      objectFit: "cover",
    }}
    />
  );
};

// ✅ extracted style (cleaner JSX)
const emptyStateStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '400px',
  border: '2px dashed #ccc',
  borderRadius: '12px',
  background: '#f9f9f9',
  color: '#555',
  fontSize: '18px',
  fontWeight: 500,
};

export default HLSPlayer;