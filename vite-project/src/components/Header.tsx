import React from 'react';

// Definindo as props do componente (se houver)
interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
    <header>
    <h1>{title}</h1>
    </header>
);
};

export default Header;