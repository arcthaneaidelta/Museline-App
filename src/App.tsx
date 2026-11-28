import React, { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { LoadingScreen } from './components/common/LoadingScreen';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(() => {
    // Check if loading has already completed in this session
    return !sessionStorage.getItem('museline_loaded');
  });

  const handleLoadingComplete = () => {
    sessionStorage.setItem('museline_loaded', 'true');
    setIsLoading(false);
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <RouterProvider router={router} />
      )}
    </>
  );
};

export default App;
