
import React from 'react';

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
}

const stepLabels = ["Fermer Xo'jaligi Ma'lumotlari", "Texnologiya Tanlash"];

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
    return (
        <div className="w-full px-4 sm:px-0">
            <div className="flex items-center">
                {Array.from({ length: totalSteps }, (_, i) => {
                    const step = i + 1;
                    const isActive = step <= currentStep;
                    return (
                        <React.Fragment key={step}>
                            <div className="flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-colors duration-300 ${
                                        isActive ? 'bg-primary' : 'bg-gray-300'
                                    }`}
                                >
                                    {step}
                                </div>
                                <p className={`mt-2 text-xs text-center ${isActive ? 'text-primary font-semibold' : 'text-gray-500'}`}>{stepLabels[i]}</p>
                            </div>
                            {step < totalSteps && (
                                <div className={`flex-1 h-1 transition-colors duration-300 ${isActive ? 'bg-primary' : 'bg-gray-300'}`}></div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressBar;
