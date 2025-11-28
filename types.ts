
export interface Technology {
    id: string;
    name: string;
    category: string;
    description: string;
    capex_per_ha?: number;
    installation_per_ha?: number;
    unit_cost?: number;
    units_per_ha?: number;
    installation?: number;
    opex_per_ha_per_year?: number;
    opex_annual_per_unit?: number;
    lifespan_years: number;
    water_saving_pct?: number;
    energy_saving_pct?: number;
    yield_improvement_pct?: number;
}

export interface CalculationInput {
    area: number;
    cropType: string;
    soilType: string;
    selectedTechIds: string[];
}

export interface CalculationResult {
    totalCapex: number;
    totalOpex: number;
    totalAnnualSaving: number;
    paybackPeriod: number;
    capexBreakdown: { name: string; value: number }[];
    inputData: CalculationInput;
}

export interface SelectOption {
    id: string;
    name: string;
}
