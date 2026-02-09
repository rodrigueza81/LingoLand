import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import { AlertCircle } from 'lucide-react';

const TurtleDisplay: React.FC = () => {
    // Import all JSONs but we will filter for turtle
    const lottieFiles = import.meta.glob('../assets/lottie/*.json', { eager: true });

    const [animationData, setAnimationData] = useState<any>(null);

    useEffect(() => {
        // Find the turtle file
        const turtleKey = Object.keys(lottieFiles).find(key => key.toLowerCase().includes('turtle'));

        if (turtleKey) {
            const module = lottieFiles[turtleKey] as any;
            setAnimationData(module.default || module);
        } else {
            // Fallback to first available if no turtle found
            const firstKey = Object.keys(lottieFiles)[0];
            if (firstKey) {
                const module = lottieFiles[firstKey] as any;
                setAnimationData(module.default || module);
            }
        }
    }, []);

    if (!animationData) {
        return (
            <div className="flex flex-col items-center justify-center text-center opacity-50">
                <AlertCircle className="mb-2" size={32} />
                <p>Turtle not found</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex items-center justify-center">
            {/* Glow effect specific to Turtle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-teal-500/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>

            <Lottie
                animationData={animationData}
                loop={true}
                className="w-full h-full drop-shadow-2xl"
                style={{
                    maxWidth: '120%', // Slight overscale for impact
                    maxHeight: '120%',
                }}
            />
        </div>
    );
};

export default TurtleDisplay;
