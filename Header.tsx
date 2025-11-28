
import React from 'react';

interface HeaderProps {
    onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div 
                    className="flex items-center space-x-3 cursor-pointer"
                    onClick={onLogoClick}
                >
                    <i className="fas fa-leaf text-3xl text-primary"></i>
                    <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                        AgroTech <span className="text-primary">CostCalc</span>
                    </h1>
                </div>
            </div>
        </header>
    );
};

export default Header;
