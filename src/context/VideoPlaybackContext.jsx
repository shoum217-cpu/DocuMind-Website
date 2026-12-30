import { createContext, useCallback, useContext, useRef, useState } from 'react';

const VideoPlaybackContext = createContext({
  isDemoPlaying: false,
  setIsDemoPlaying: () => {},
  registerPlayHandler: () => {},
  watchDemo: () => {},
});

export function VideoPlaybackProvider({ children }) {
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const playHandlerRef = useRef(null);

  const registerPlayHandler = useCallback((fn) => {
    playHandlerRef.current = fn;
  }, []);

  const watchDemo = useCallback(() => {
    const target = document.getElementById('demo');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      if (typeof playHandlerRef.current === 'function') {
        playHandlerRef.current();
      }
    }, 380);
  }, []);

  return (
    <VideoPlaybackContext.Provider
      value={{
        isDemoPlaying,
        setIsDemoPlaying,
        registerPlayHandler,
        watchDemo,
      }}
    >
      {children}
    </VideoPlaybackContext.Provider>
  );
}

export function useVideoPlayback() {
  return useContext(VideoPlaybackContext);
}
