
import React from 'react';
import { CalculationInput, Technology } from '../types';
import { TECHNOLOGIES } from '../constants';

interface Step2Props {
    data: CalculationInput;
    onDataChange: (data: Partial<CalculationInput>) => void;
}

const TechnologyCard: React.FC<{
    tech: Technology,
    isSelected: boolean,
    onToggle: (id: string) => void
}> = ({ tech, isSelected, onToggle }) => {
    return (
        <div
            onClick={() => onToggle(tech.id)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected ? 'border-primary bg-orange-50 shadow-md' : 'border-gray-200 bg-white hover:border-primary-light'
            }`}
        >
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-gray-800">{tech.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{tech.category}</p>
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${
                    isSelected ? 'bg-primary' : 'bg-gray-300'
                }`}>
                    {isSelected && <i className="fas fa-check"></i>}
                </div>
            </div>
            <p className="text-gray-600 mt-2 text-sm">{tech.description}</p>
        </div>
    );
};

const Step2TechnologySelection: React.FC<Step2Props> = ({ data, onDataChange }) => {
    const handleToggle = (techId: string) => {
        const selectedTechIds = data.selectedTechIds.includes(techId)
            ? data.selectedTechIds.filter(id => id !== techId)
            : [...data.selectedTechIds, techId];
        onDataChange({ selectedTechIds });
    };

    return (
        <div className="animate-fade-in">
            <h3 className="text-xl font-semibold text-center mb-4">Texnologiyalarni Tanlang</h3>
            <p className="text-center text-gray-500 mb-6">Joriy qilmoqchi bo'lgan texnologiyalaringizni belgilang.</p>
            <div className="grid md:grid-cols-2 gap-4">
                {TECHNOLOGIES.map(tech => (
                    <TechnologyCard
                        key={tech.id}
                        tech={tech}
                        isSelected={data.selectedTechIds.includes(tech.id)}
                        onToggle={handleToggle}
                    />
                ))}
            </div>
        </div>
    );
};

export default Step2TechnologySelection;
