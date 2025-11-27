'use client';

import { useState } from 'react';
import Spline from '@splinetool/react-spline';

export default function SplineScene() {
const [isLoading, setIsLoading] = useState(true);

return (
    <div className="relative w-full h-full">
    {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
    )}
    <Spline 
        scene="https://prod.spline.design/6PTbKPq7OIDz85Vt/scene.splinecode"
        onLoad={() => setIsLoading(false)}
    />
    </div>
);
}