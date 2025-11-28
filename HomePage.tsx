
import React, { useState } from 'react';

interface HomePageProps {
    onStart: () => void;
}

const FeatureCard: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-md text-center transform hover:scale-105 transition-transform duration-300">
        <i className={`fas ${icon} text-4xl text-primary mb-4`}></i>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const AccordionItem: React.FC<{
    id: string;
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    toggle: () => void;
}> = ({ id, title, children, isOpen, toggle }) => (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <button
            onClick={toggle}
            className="w-full flex justify-between items-center p-5 bg-white hover:bg-gray-50 text-left transition-colors"
            aria-expanded={isOpen}
            aria-controls={`content-${id}`}
        >
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <i className={`fas fa-chevron-down transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`}></i>
        </button>
        <div
            id={`content-${id}`}
            className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-screen' : 'max-h-0'}`}
        >
            <div className="p-5 bg-lightgray text-gray-700 text-left border-t border-gray-200">
                {children}
            </div>
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
    const [openAccordion, setOpenAccordion] = useState<string | null>(null);

    const toggleAccordion = (id: string) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    return (
        <div className="text-center">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8 md:p-12">
                <i className="fas fa-solar-panel text-6xl text-primary mb-4"></i>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                    AgroTech CostCalc-ga Xush Kelibsiz!
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                    Zamonaviy agrotexnologiyalar uchun xarajatlarni 5 daqiqada hisoblang. Fermangiz kelajagiga bugun sarmoya kiriting va uning samarasini prognoz qiling.
                </p>
                <button
                    onClick={onStart}
                    className="bg-primary text-white font-bold py-3 px-10 rounded-full text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg transform hover:scale-105"
                >
                    <i className="fas fa-calculator mr-2"></i>
                    Hisoblashni Boshlash
                </button>
            </div>
            
            <div className="mt-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Asosiy imkoniyatlar</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon="fa-seedling"
                        title="Aniq Hisob-Kitob"
                        description="Maydon, ekin turi va tanlangan texnologiyalar asosida detallashgan xarajatlar tahlili."
                    />
                    <FeatureCard
                        icon="fa-chart-pie"
                        title="Investitsiya Tahlili"
                        description="Sarmoya qaytimi (ROI) va o'zini qoplash muddatini (Payback Period) avtomatik hisoblash."
                    />
                    <FeatureCard
                        icon="fa-file-pdf"
                        title="Hisobotlar"
                        description="Yakuniy natijalarni oson tushuniladigan jadvallar, grafiklar va PDF formatida oling."
                    />
                </div>
            </div>

            <div className="mt-20">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Foydali Ma'lumotlar</h2>
                <div className="max-w-3xl mx-auto space-y-4">
                     <AccordionItem
                        id="innovative"
                        title="Innovatsion Texnologiyalar"
                        isOpen={openAccordion === 'innovative'}
                        toggle={() => toggleAccordion('innovative')}
                    >
                        <p>
                            Qishloq xo'jaligidagi innovatsiyalar hosildorlikni oshirish, resurslarni tejash va ekologik barqarorlikni ta'minlashga qaratilgan. Bularga genetik modifikatsiyalangan ekinlar, vertikal fermerchilik, gidroponika va aqlli qishloq xo'jaligi kabi yondashuvlar kiradi. Ular oziq-ovqat xavfsizligini ta'minlashda muhim rol o'ynaydi.
                        </p>
                    </AccordionItem>
                    <AccordionItem
                        id="digital"
                        title="Raqamli Texnologiyalar"
                        isOpen={openAccordion === 'digital'}
                        toggle={() => toggleAccordion('digital')}
                    >
                        <p>
                           Raqamli texnologiyalar dehqonchilikni aniqroq va samaraliroq qiladi. Bularga dronlar yordamida ekinlarni kuzatish, tuproq va ob-havo holatini o'lchaydigan IoT sensorlari, hamda fermani boshqarish uchun maxsus dasturiy ta'minotlar kiradi. Bu texnologiyalar ma'lumotlarga asoslangan qarorlar qabul qilish imkonini beradi.
                        </p>
                    </AccordionItem>
                    <AccordionItem
                        id="water-saving"
                        title="Suv Tejovchi Texnologiyalar"
                        isOpen={openAccordion === 'water-saving'}
                        toggle={() => toggleAccordion('water-saving')}
                    >
                        <p>
                           Suv tanqisligi sharoitida suvni tejash o'ta muhim. Tomchilatib sug'orish, yomg'irlatib sug'orish va aqlli sug'orish tizimlari suvni to'g'ridan-to'g'ri o'simlik ildiziga yetkazib, uning isrof bo'lishini keskin kamaytiradi. Bu tizimlar nafaqat suvni, balki energiya va mehnat sarfini ham tejaydi.
                        </p>
                    </AccordionItem>
                    <AccordionItem
                        id="resource-saving"
                        title="Resurs Tejovchi Texnologiyalar"
                        isOpen={openAccordion === 'resource-saving'}
                        toggle={() => toggleAccordion('resource-saving')}
                    >
                        <p>
                            Bu texnologiyalar yer, yoqilg'i va o'g'it kabi resurslardan unumli foydalanishga yordam beradi. "No-till" (shudgorsiz) dehqonchilik tuproq unumdorligini saqlaydi va yoqilg'i sarfini kamaytiradi. Quyosh panellari yordamida ishlaydigan nasoslar elektr energiyasiga bog'liqlikni bartaraf etadi va operatsion xarajatlarni pasaytiradi.
                        </p>
                    </AccordionItem>
                </div>
            </div>

            {/* Ilova Haqida Bo'limi */}
            <div className="mt-20 border-t border-gray-200 pt-16">
                <h2 className="text-3xl font-bold text-gray-800 mb-10">Ilova Haqida</h2>
                
                <div className="grid md:grid-cols-2 gap-12 items-center text-left">
                    <div>
                        <h3 className="text-2xl font-bold text-primary mb-4">
                            <i className="fas fa-bullseye mr-3"></i>
                            Ilovaning Maqsadi
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            AgroTech CostCalc ilovasi O'zbekiston fermerlari va agrobiznes vakillari uchun maxsus ishlab chiqilgan bo'lib, uning asosiy maqsadi <strong>resurs tejovchi texnologiyalarni</strong> joriy etishning moliyaviy samaradorligini oldindan baholashdir. Biz murakkab iqtisodiy hisob-kitoblarni avtomatlashtirish orqali sizga to'g'ri investitsiya qarorlarini qabul qilishda ko'maklashamiz.
                        </p>
                        
                        <h3 className="text-2xl font-bold text-primary mb-4">
                            <i className="fas fa-star mr-3"></i>
                            Qanday qulayliklar beradi?
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-700">
                                <i className="fas fa-check text-green-500 mr-3"></i>
                                <span>Murakkab formulalarsiz tezkor hisob-kitoblar</span>
                            </li>
                            <li className="flex items-center text-gray-700">
                                <i className="fas fa-check text-green-500 mr-3"></i>
                                <span>Real bozor narxlariga asoslangan (taxminiy) ma'lumotlar</span>
                            </li>
                            <li className="flex items-center text-gray-700">
                                <i className="fas fa-check text-green-500 mr-3"></i>
                                <span>Natijalarni PDF va CSV formatida yuklab olish</span>
                            </li>
                            <li className="flex items-center text-gray-700">
                                <i className="fas fa-check text-green-500 mr-3"></i>
                                <span>Mobil qurilmalarga moslashgan qulay interfeys</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                         <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                            Erishiladigan Natijalar
                        </h3>
                        <div className="space-y-6">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                                        <i className="fas fa-wallet text-xl"></i>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-medium text-gray-900">Aniq Moliyaviy Reja</h4>
                                    <p className="mt-1 text-gray-500">Loyiha uchun ketadigan boshlang'ich (CAPEX) va yillik operatsion (OPEX) xarajatlarni aniq hisoblang.</p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                                        <i className="fas fa-chart-line text-xl"></i>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-medium text-gray-900">Investitsiya Qaytimi (ROI)</h4>
                                    <p className="mt-1 text-gray-500">Texnologiya qancha vaqt ichida o'zini oqlashini va qachon foyda keltirishni boshlashini prognoz qiling.</p>
                                </div>
                            </div>

                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                                        <i className="fas fa-tint text-xl"></i>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-medium text-gray-900">Resurslar Samaradorligi</h4>
                                    <p className="mt-1 text-gray-500">Suv, elektr energiyasi va boshqa resurslarni tejash hisobiga erishiladigan iqtisodiy foydani ko'ring.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default HomePage;
