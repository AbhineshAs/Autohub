import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const useScrollReveal = () => {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    // 1. Setup IntersectionObserver for reveal behavior
    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, observerOptions);

    // 2. Function to observe target elements
    const observeElements = () => {
      const revealElements = document.querySelectorAll('.reveal-on-scroll:not(.reveal-visible)');
      revealElements.forEach((el) => intersectionObserver.observe(el));
    };

    // 3. Setup MutationObserver to detect dynamic content changes (like filtering)
    const mutationObserver = new MutationObserver((mutations) => {
      let shouldScan = false;
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldScan = true;
        }
      });
      if (shouldScan) observeElements();
    });

    // Start observing immediately
    observeElements();
    
    // Watch the root element for dynamic changes
    mutationObserver.observe(document.body, { 
      childList: true, 
      subtree: true 
    });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.pathname]); // Still re-run on route change to clear old observers if needed
};

export default useScrollReveal;
