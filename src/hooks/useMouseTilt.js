import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * useMouseTilt - A hook for 3D card tilt effect based on mouse movement
 * @param {number} maxTilt - Maximum tilt angle in degrees
 * @returns {object} - { ref, tiltStyle }
 */
const useMouseTilt = (maxTilt = 10) => {
    const [tiltStyle, setTiltStyle] = useState({});
    const ref = useRef(null);

    const handleMouseMove = useCallback((e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within element
        const y = e.clientY - rect.top;  // y position within element

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -maxTilt;
        const rotateY = ((x - centerX) / centerX) * maxTilt;

        setTiltStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
            transition: 'transform 0.1s ease-out'
        });
    }, [maxTilt]);

    const handleMouseLeave = useCallback(() => {
        setTiltStyle({
            transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
            transition: 'transform 0.5s ease-out'
        });
    }, []);

    useEffect(() => {
        const element = ref.current;
        if (element) {
            element.addEventListener('mousemove', handleMouseMove);
            element.addEventListener('mouseleave', handleMouseLeave);
        }
        return () => {
            if (element) {
                element.removeEventListener('mousemove', handleMouseMove);
                element.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [handleMouseMove, handleMouseLeave]);

    return { ref, tiltStyle };
};

export default useMouseTilt;
