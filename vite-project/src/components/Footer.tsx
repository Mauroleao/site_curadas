import React from 'react';

const linkStyle: React.CSSProperties = {
  margin: '0 10px',
  textDecoration: 'none',
  color: 'blue',
};

const footerStyle: React.CSSProperties = {
  padding: '20px',
  backgroundColor: '#f1f1f1',
  textAlign: 'center',
};

const linksStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  marginTop: '10px',
};

const Footer: React.FC = () => {
return (
    <footer style={footerStyle}>
    <p>© 2024 Meu Site. Todos os direitos reservados.</p>
    <div style={linksStyle}>
        <a href="/sobre" style={linkStyle}>Sobre</a>
        <a href="/contato" style={linkStyle}>Contato</a>
        <a href="/privacidade" style={linkStyle}>Política de Privacidade</a>
    </div>
    </footer>
);
};

export default Footer;