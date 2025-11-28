import React from 'react';
import { CalculationResult } from '../types';
import { CROP_TYPES, SOIL_TYPES, TECHNOLOGIES } from '../constants';
import ResultsCharts from './ResultsCharts';

interface ResultsPageProps {
    result: CalculationResult;
    onRecalculate: () => void;
    onEdit: () => void;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

const InfoCard: React.FC<{ title: string; value: string; icon: string; color: string; tooltip: string }> = ({ title, value, icon, color, tooltip }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4 relative group">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${color}`}>
            <i className={`fas ${icon} text-3xl text-white`}></i>
        </div>
        <div>
            <p className="text-gray-500 text-sm">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {tooltip}
        </div>
    </div>
);

const ResultsPage: React.FC<ResultsPageProps> = ({ result, onRecalculate, onEdit }) => {
    const { totalCapex, totalOpex, totalAnnualSaving, paybackPeriod, inputData, capexBreakdown } = result;

    const selectedTechNames = TECHNOLOGIES
        .filter(t => inputData.selectedTechIds.includes(t.id))
        .map(t => t.name)
        .join(', ');

    const downloadCSV = () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "Parametr,Qiymat\r\n";
        csvContent += `Umumiy Boshlang'ich Xarajat (CAPEX),${totalCapex}\r\n`;
        csvContent += `Yillik Operatsion Xarajat (OPEX),${totalOpex}\r\n`;
        csvContent += `Yillik Tejamkorlik,${totalAnnualSaving}\r\n`;
        csvContent += `O'zini Qoplash Muddati (yil),${paybackPeriod.toFixed(2)}\r\n`;
        csvContent += `\r\nCAPEX Taqsimoti\r\n`;
        capexBreakdown.forEach(item => {
            csvContent += `${item.name},${item.value}\r\n`;
        });
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "agrotech_costcalc_hisoboti.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const generatePDF = () => {
        const { jsPDF } = (window as any).jspdf;
        if (!jsPDF) {
            console.error("jsPDF is not loaded");
            return;
        }
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("AgroTech CostCalc Hisoboti", 14, 22);

        doc.setFontSize(14);
        doc.text("Loyiha Xulosasi", 14, 35);
        doc.setFontSize(11);
        doc.text(`Maydon: ${inputData.area} ga`, 14, 42);
        doc.text(`Ekin turi: ${CROP_TYPES.find(c => c.id === inputData.cropType)?.name || ''}`, 14, 49);
        doc.text(`Tuproq turi: ${SOIL_TYPES.find(s => s.id === inputData.soilType)?.name || ''}`, 14, 56);
        doc.text("Tanlangan Texnologiyalar:", 14, 63);
        doc.setFontSize(10);
        doc.text(selectedTechNames, 20, 70, { maxWidth: 170 });

        let yPos = 85;
        doc.setFontSize(14);
        doc.text("Asosiy Ko'rsatkichlar", 14, yPos);
        yPos += 7;
        doc.setFontSize(11);
        doc.text(`Boshlang'ich Xarajat (CAPEX): ${formatCurrency(totalCapex)}`, 14, yPos);
        yPos += 7;
        doc.text(`Yillik Xizmat (OPEX): ${formatCurrency(totalOpex)}`, 14, yPos);
        yPos += 7;
        doc.text(`Yillik Tejamkorlik: ${formatCurrency(totalAnnualSaving)}`, 14, yPos);
        yPos += 7;
        doc.text(`O'zini Qoplash Muddati: ${paybackPeriod.toFixed(1)} yil`, 14, yPos);

        yPos += 12;
        doc.setFontSize(14);
        doc.text("Boshlang'ich Xarajat Taqsimoti (CAPEX)", 14, yPos);
        yPos += 7;
        doc.setFontSize(11);
        capexBreakdown.forEach(item => {
            if (yPos > 280) { // New page if content overflows
                doc.addPage();
                yPos = 20;
            }
            doc.text(`${item.name}: ${formatCurrency(item.value)}`, 14, yPos);
            yPos += 7;
        });

        doc.save("agrotech_costcalc_hisoboti.pdf");
    };

    return (
        <div className="animate-fade-in max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-2xl">
                <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">Hisob-kitob Natijalari</h2>
                        <p className="text-gray-600 mt-1">Sizning tanlovingiz asosida tayyorlangan tahlil.</p>
                    </div>
                    <div className="flex items-center space-x-2 mt-4 md:mt-0">
                        <button
                            onClick={onEdit}
                            className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors"
                        >
                            <i className="fas fa-arrow-left mr-2"></i>
                            Orqaga
                        </button>
                        <button
                            onClick={onRecalculate}
                            className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                             <i className="fas fa-redo mr-2"></i>
                            Qayta Hisoblash
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <InfoCard title="Boshlang'ich Xarajat (CAPEX)" value={formatCurrency(totalCapex)} icon="fa-coins" color="bg-blue-500" tooltip="Texnologiyalarni sotib olish va o'rnatish uchun umumiy sarmoya." />
                    <InfoCard title="Yillik Xizmat (OPEX)" value={formatCurrency(totalOpex)} icon="fa-cogs" color="bg-yellow-500" tooltip="Tanlangan texnologiyalarga yillik texnik xizmat ko'rsatish xarajati."/>
                    <InfoCard title="Yillik Tejamkorlik" value={formatCurrency(totalAnnualSaving)} icon="fa-leaf" color="bg-green-500" tooltip="Suv va energiya tejash hisobiga yillik iqtisod qilinadigan mablag'."/>
                    <InfoCard title="O'zini Qoplash Muddati" value={`${paybackPeriod.toFixed(1)} yil`} icon="fa-calendar-alt" color="bg-purple-500" tooltip="Sarmoyangiz yillik tejamkorlik hisobiga qancha yilda o'zini qoplashi."/>
                </div>
                
                <div className="grid lg:grid-cols-5 gap-8">
                    <div className="lg:col-span-3 bg-lightgray p-6 rounded-lg">
                       <h3 className="text-xl font-semibold mb-4 text-gray-700">Xarajatlar Tahlili</h3>
                       <ResultsCharts capexBreakdown={capexBreakdown} savings={totalAnnualSaving} payback={paybackPeriod} />
                    </div>
                    <div className="lg:col-span-2 bg-lightgray p-6 rounded-lg">
                        <h3 className="text-xl font-semibold mb-4 text-gray-700">Loyiha Xulosasi</h3>
                        <div className="space-y-3 text-gray-700">
                           <p><strong><i className="fas fa-ruler-combined mr-2 text-primary"></i>Maydon:</strong> {inputData.area} ga</p>
                           <p><strong><i className="fas fa-seedling mr-2 text-primary"></i>Ekin turi:</strong> {CROP_TYPES.find(c => c.id === inputData.cropType)?.name}</p>
                           <p><strong><i className="fas fa-mountain mr-2 text-primary"></i>Tuproq turi:</strong> {SOIL_TYPES.find(s => s.id === inputData.soilType)?.name}</p>
                           <div className="pt-2">
                               <p className="font-bold"><i className="fas fa-cogs mr-2 text-primary"></i>Tanlangan Texnologiyalar:</p>
                               <p className="text-sm pl-6">{selectedTechNames}</p>
                           </div>
                        </div>

                        <div className="mt-8">
                           <h4 className="font-semibold mb-3">Tavsiyalar</h4>
                           <p className="text-sm bg-blue-50 border border-blue-200 p-3 rounded-md">
                               Ushbu hisob-kitoblar taxminiy bo'lib, dastlabki moliyaviy tahlil uchun mo'ljallangan. Aniq xarajatlar va texnik xususiyatlar uchun tanlangan texnologiyalarni yetkazib beruvchilar bilan bog'lanishingiz tavsiya etiladi. Shuningdek, qishloq xo'jaligini qo'llab-quvvatlash bo'yicha mavjud davlat dasturlari, imtiyozli kreditlar va subsidiyalar haqida ma'lumot olish loyihangizni yanada samarali amalga oshirishga yordam beradi.
                           </p>
                        </div>

                        <div className="mt-8 flex space-x-4">
                            <button onClick={downloadCSV} className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                               <i className="fas fa-file-csv mr-2"></i> CSV Yuklash
                            </button>
                            <button onClick={generatePDF} className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">
                                <i className="fas fa-file-pdf mr-2"></i> PDF Yuklash
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultsPage;