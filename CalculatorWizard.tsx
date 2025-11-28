
import React, { useState } from 'react';
import { CalculationInput } from '../types';
import ProgressBar from './ProgressBar';
import Step1FarmDetails from './Step1FarmDetails';
import Step2TechnologySelection from './Step2TechnologySelection';

interface CalculatorWizardProps {
    initialData: CalculationInput;
    onCalculate: (data: CalculationInput) => void;
    onBackToHome: () => void;
}

const CalculatorWizard: React.FC<CalculatorWizardProps> = ({ initialData, onCalculate, onBackToHome }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<CalculationInput>(initialData);
    const [error, setError] = useState<string>('');
    const totalSteps = 2;

    const nextStep = () => {
        setError('');
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        } else {
            onBackToHome();
        }
    };

    const handleDataChange = (data: Partial<CalculationInput>) => {
        setFormData(prev => ({ ...prev, ...data }));
    };

    const handleSubmit = () => {
        if (formData.selectedTechIds.length === 0) {
            setError("Iltimos, kamida bitta texnologiya tanlang.");
            return;
        }
        setError('');
        onCalculate(formData);
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-2">Xarajat Kalkulyatori</h2>
            <p className="text-center text-gray-600 mb-6">Quyidagi qadamlarni to'ldiring</p>
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

            <div className="mt-8">
                {currentStep === 1 && (
                    <Step1FarmDetails data={formData} onDataChange={handleDataChange} />
                )}
                {currentStep === 2 && (
                    <Step2TechnologySelection data={formData} onDataChange={handleDataChange} />
                )}
            </div>
            
            {error && <p className="text-red-500 text-center mt-4">{error}</p>}

            <div className="flex justify-between items-center mt-10">
                <button
                    onClick={prevStep}
                    className="bg-gray-300 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-400 transition-colors"
                >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Oldingi
                </button>
                {currentStep < totalSteps ? (
                    <button
                        onClick={nextStep}
                        className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-colors"
                    >
                        Keyingi
                        <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600 transition-colors"
                    >
                        <i className="fas fa-check mr-2"></i>
                        Hisoblash
                    </button>
                )}
            </div>
        </div>
    );
};

export default CalculatorWizard;