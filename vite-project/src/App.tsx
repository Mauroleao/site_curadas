import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <Header title="Bem-vindo ao Meu Site com Vite e TypeScript" />
      <p>Este é o conteúdo principal do site.</p>
      <Footer />
    </div>
    
  );
};

export default App;