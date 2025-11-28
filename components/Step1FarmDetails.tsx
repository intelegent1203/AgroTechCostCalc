
import React, { useState, useEffect } from 'react';
import { CalculationInput } from '../types';
import { CROP_TYPES, SOIL_TYPES } from '../constants';

interface Step1Props {
    data: CalculationInput;
    onDataChange: (data: Partial<CalculationInput>) => void;
}

const Step1FarmDetails: React.FC<Step1Props> = ({ data, onDataChange }) => {
    // Inputdagi qiymatni boshqarish uchun local state
    // Bu foydalanuvchiga "10." yoki "0.5" kabi qiymatlarni qulay kiritish imkonini beradi
    const [localArea, setLocalArea] = useState(data.area === 0 ? '' : data.area.toString());

    useEffect(() => {
        // Agar tashqaridan (masalan, Reset orqali) data.area o'zgarsa, local stateni yangilash
        // Lekin foydalanuvchi yozayotganda (masalan "10.") qayta render bo'lishini oldini olish
        const parsedLocal = parseFloat(localArea);
        const isMatch = !isNaN(parsedLocal) && parsedLocal === data.area;
        const bothZero = (localArea === '' || localArea === '0') && data.area === 0;

        if (!isMatch && !bothZero) {
            setLocalArea(data.area === 0 ? '' : data.area.toString());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.area]);

    const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setLocalArea(val);

        const num = parseFloat(val);
        // Raqam bo'lsa yangilaymiz, aks holda (bo'sh bo'lsa) 0 deb olamiz
        if (!isNaN(num)) {
            onDataChange({ area: num });
        } else if (val === '') {
            onDataChange({ area: 0 });
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label htmlFor="area" className="block text-lg font-medium text-gray-700 mb-2">
                    Yer maydoni (gektar)
                </label>
                <div className="relative">
                    <input
                        type="number"
                        id="area"
                        min="0"
                        step="0.01"
                        value={localArea}
                        onChange={handleAreaChange}
                        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary text-xl"
                        placeholder="Masalan, 25"
                    />
                     <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 text-lg">ga</span>
                </div>
            </div>
            <div>
                <label htmlFor="cropType" className="block text-lg font-medium text-gray-700 mb-2">
                    Ekin turi
                </label>
                <select
                    id="cropType"
                    value={data.cropType}
                    onChange={(e) => onDataChange({ cropType: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary bg-white"
                >
                    {CROP_TYPES.map(option => (
                        <option key={option.id} value={option.id}>{option.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="soilType" className="block text-lg font-medium text-gray-700 mb-2">
                    Tuproq turi
                </label>
                <select
                    id="soilType"
                    value={data.soilType}
                    onChange={(e) => onDataChange({ soilType: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary bg-white"
                >
                    {SOIL_TYPES.map(option => (
                        <option key={option.id} value={option.id}>{option.name}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default Step1FarmDetails;
