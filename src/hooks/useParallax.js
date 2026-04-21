import { useState, useEffect, useRef } from 'react';

/**
 * useParallax - A hook to track an element's scroll progress
 * @param {number} speed - The parallax intensity (standard is 0.1 to 0.5)
 * @returns {object} - { ref, offset }
 */
const useParallax = (speed = 0.2) => {
    const [offset, setOffset] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;

            const rect = ref.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Calculate how far the element is from the center of the viewport
            const elementCenter = rect.top + rect.height / 2;
            const viewportCenter = viewportHeight / 2;
            const distanceFromCenter = elementCenter - viewportCenter;

            // Apply parallax speed
            setOffset(distanceFromCenter * speed);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial position

        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return { ref, offset };
};

export default useParallax;
