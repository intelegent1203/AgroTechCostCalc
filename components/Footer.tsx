
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-white border-t mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-gray-600">
                <p>&copy; {currentYear} AgroTech CostCalc. Barcha huquqlar himoyalangan.</p>
            </div>
        </footer>
    );
};

export default Footer;
