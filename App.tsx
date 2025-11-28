
import React, { useState, useCallback } from 'react';
import { CalculationInput, CalculationResult, Technology } from './types';
import { TECHNOLOGIES, CROP_TYPES, SOIL_TYPES } from './constants';
import HomePage from './components/HomePage';
import CalculatorWizard from './components/CalculatorWizard';
import ResultsPage from './components/ResultsPage';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [page, setPage] = useState<'home' | 'calculator' | 'results'>('home');
    const [calculationInput, setCalculationInput] = useState<CalculationInput>({
        area: 10,
        cropType: CROP_TYPES[0].id,
        soilType: SOIL_TYPES[0].id,
        selectedTechIds: [],
    });
    const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);

    const handleStart = () => {
        setPage('calculator');
    };

    const handleReset = () => {
        setCalculationInput({
            area: 10,
            cropType: CROP_TYPES[0].id,
            soilType: SOIL_TYPES[0].id,
            selectedTechIds: [],
        });
        setCalculationResult(null);
        setPage('calculator');
    };

    const handleBackToHome = () => {
        setCalculationInput({
            area: 10,
            cropType: CROP_TYPES[0].id,
            soilType: SOIL_TYPES[0].id,
            selectedTechIds: [],
        });
        setCalculationResult(null);
        setPage('home');
    };

    const handleEditCalculation = () => {
        setPage('calculator');
    };

    const calculateCosts = useCallback((input: CalculationInput): CalculationResult => {
        const selectedTechs = TECHNOLOGIES.filter(tech => input.selectedTechIds.includes(tech.id));
        
        let totalCapex = 0;
        let totalOpex = 0;
        let totalWaterSaving = 0;
        let totalEnergySaving = 0;
        
        const capexBreakdown: { name: string, value: number }[] = [];

        selectedTechs.forEach(tech => {
            let capex = 0;
            let opex = 0;

            if (tech.capex_per_ha) capex += tech.capex_per_ha * input.area;
            if (tech.installation_per_ha) capex += tech.installation_per_ha * input.area;
            if (tech.unit_cost && tech.units_per_ha) capex += tech.unit_cost * tech.units_per_ha * input.area;
            if (tech.installation) capex += tech.installation;

            if (tech.opex_per_ha_per_year) opex += tech.opex_per_ha_per_year * input.area;
            if (tech.opex_annual_per_unit && tech.units_per_ha) opex += tech.opex_annual_per_unit * tech.units_per_ha * input.area;
            
            totalCapex += capex;
            totalOpex += opex;
            capexBreakdown.push({ name: tech.name, value: capex });
            
            totalWaterSaving += tech.water_saving_pct || 0;
            totalEnergySaving += tech.energy_saving_pct || 0;
        });

        // Simplified saving calculation (assuming baseline costs)
        const avgWaterCostPerHa = 50; // USD
        const avgEnergyCostPerHa = 100; // USD
        
        // Mantiqiy cheklov: Tejamkorlik 100% dan oshib ketmasligi kerak
        const effectiveWaterSaving = Math.min(totalWaterSaving, 100);
        const effectiveEnergySaving = Math.min(totalEnergySaving, 100);

        const annualWaterSaving = (avgWaterCostPerHa * input.area) * (effectiveWaterSaving / 100);
        const annualEnergySaving = (avgEnergyCostPerHa * input.area) * (effectiveEnergySaving / 100);
        const totalAnnualSaving = annualWaterSaving + annualEnergySaving;

        const paybackPeriod = totalCapex > 0 && totalAnnualSaving > 0 ? totalCapex / totalAnnualSaving : 0;
        
        return {
            totalCapex,
            totalOpex,
            totalAnnualSaving,
            paybackPeriod,
            capexBreakdown,
            inputData: input
        };
    }, []);

    const handleCalculate = (input: CalculationInput) => {
        const result = calculateCosts(input);
        setCalculationResult(result);
        setPage('results');
    };

    const renderPage = () => {
        switch (page) {
            case 'calculator':
                return <CalculatorWizard initialData={calculationInput} onCalculate={handleCalculate} onBackToHome={handleBackToHome} />;
            case 'results':
                return calculationResult && <ResultsPage result={calculationResult} onRecalculate={handleReset} onEdit={handleEditCalculation} />;
            case 'home':
            default:
                return <HomePage onStart={handleStart} />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-secondary">
            <Header onLogoClick={handleBackToHome} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

export default App;
