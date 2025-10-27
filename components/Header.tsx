
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="sticky top-0 z-20 bg-gray-900/80 backdrop-blur-lg pt-6 pb-3 px-4 flex items-center justify-center">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-400 mr-2">
                <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M15 7H21V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h1 className="text-3xl font-bold text-green-400 text-center tracking-wider">StonksAI</h1>
        </header>
    );
}

export default Header;
