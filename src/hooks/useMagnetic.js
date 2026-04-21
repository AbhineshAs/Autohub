import { useState, useRef, useEffect } from 'react';

export const useMagnetic = (intensity = 0.5) => {
    const ref = useRef(null);
    const [style, setStyle] = useState({});

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e) => {
            const { left, top, width, height } = element.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const deltaX = (e.clientX - centerX) * intensity;
            const deltaY = (e.clientY - centerY) * intensity;

            setStyle({
                transform: `translate(${deltaX}px, ${deltaY}px)`,
                transition: 'transform 0.1s ease-out'
            });
        };

        const handleMouseLeave = () => {
            setStyle({
                transform: 'translate(0px, 0px)',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
            });
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [intensity]);

    return [ref, style];
};
