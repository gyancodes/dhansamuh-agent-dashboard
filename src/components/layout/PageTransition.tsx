
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (location) {
      setAnimating(true);
      setTimeout(() => {
        setDisplayChildren(children);
        setAnimating(false);
      }, 300);
    }
  }, [location, children]);

  return (
    <div
      className={`transition-all duration-300 ease-in-out ${
        animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
      }`}
    >
      {displayChildren}
    </div>
  );
};
