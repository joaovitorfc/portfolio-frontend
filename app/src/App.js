import './App.css';
import minhaFoto from './mw.jpg';
import { FaHtml5, FaCss3Alt, FaReact, FaJs, FaGithub , FaFigma} from 'react-icons/fa';
import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dados do formulário:", formData);
    alert("Formulário enviado!");
    setFormData({ nome: "", email: "", mensagem: "" }); // limpa os campos
  };

  return (
    <div className="App" style={{ fontFamily: 'Montserrat, sans-serif', scrollBehavior: 'smooth' }}>
      {/* NAV */}
      <nav style={navStyle}>
        <ul style={ulStyle}>
          <li><a href="#home" style={navLinkStyle}>Início</a></li>
          <li><a href="#sobre" style={navLinkStyle}>Sobre Mim</a></li>
          <li><a href="#projetos" style={navLinkStyle}>Projetos</a></li>
          <li><a href="#contato" style={navLinkStyle}>Contato</a></li>
        </ul>
      </nav>

      {/* HOME */}
      <section id="home" style={{
          ...sectionStyle,
          background: 'linear-gradient(135deg, #00110e, #000)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '40px',
          padding: '80px 60px',
        }}>
        <div style={{ flex: '1 1 400px', maxWidth: '800px' }}>
          <h1 style={{ fontSize: '4rem', color: '#00ffc6', marginBottom: '16px' }}>João Vitor Carvalho</h1>
          <h2 style={{ fontSize: '40px', fontWeight: '500', color: '#fff', marginTop: '-10px' }}>Desenvolvedor Front-End</h2>
          <p style={{ fontSize: '20px', marginTop: '20px', lineHeight: '1.6', color: '#d9fff8' }}>
            Crio experiências digitais modernas e responsivas utilizando tecnologias como
            <strong> HTML, CSS, Tailwind, React</strong> e <strong>JavaScript</strong>.
          </p>
          <button
            style={buttonPrimaryStyle}
            onMouseOver={e => { e.currentTarget.style.background = '#00e6b8'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseOut={e => { e.currentTarget.style.background = '#00ffc6'; e.currentTarget.style.transform = 'scale(1)'; }}
            onClick={() => window.location.href = '#contato'}
          >
            Vamos Conversar!
          </button>
          <button
            style={buttonSecondaryStyle}
            onMouseOver={e => { e.currentTarget.style.background = '#00ffc6'; e.currentTarget.style.color = '#00110e'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#00ffc6'; e.currentTarget.style.transform = 'scale(1)'; }}
            onClick={() => window.open('https://drive.google.com/file/d/1bX4jv5k1Hh7g8KJYk5Zz5F5Z5F5Z5F5Z/view?usp=sharing', '_blank')}
          >
            Baixar CV
          </button>
        </div>

        <div style={{ flex: '0 1 400px', textAlign: 'center' }}>
          <img
            src={minhaFoto}
            alt="João Vitor Carvalho"
            style={{
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #00ffc6',
              boxShadow: '0 0 25px rgba(0,255,198,0.4)',
            }}
          />
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" style={{ ...sectionStyle, background: '#050f0d' }}>
        <h2 style={titleStyle}>Sobre Mim</h2>
        <div style={sobreContainer}>
          <p style={textStyle}>
            Sou <strong>Técnico em Desenvolvimento de Sistemas</strong> formado pela ETEC Monsenhor Antônio Magliano e atualmente
            curso <strong>Ciência da Computação</strong> na <strong>Universidade de Marília (UNIMAR)</strong>.<br /><br />
            Tenho foco em desenvolvimento <strong>Front-End</strong>, com experiência acadêmica e prática em
            <strong> React, PHP, JavaScript, MySQL</strong> e <strong>Tailwind CSS</strong>.<br /><br />
            Meu objetivo é unir design e tecnologia para criar interfaces modernas, acessíveis e impactantes.
          </p>

          <h3 style={{ color: '#00ffc6',marginTop: '40px', fontSize: '1.5rem' }}>Tecnologias que utilizo em meus projetos</h3>
          <div style={iconContainer}>
            <FaHtml5 style={iconStyle} title="HTML5" />
            <FaCss3Alt style={iconStyle} title="CSS3" />
            <FaJs style={iconStyle} title="JavaScript" />
            <FaReact style={iconStyle} title="React" /> 
            <FaFigma style={iconStyle} title="Figma" />
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" style={{ ...sectionStyle, background: '#000' }}>
        <h2 style={titleStyle}>Projetos</h2>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '24px',
          marginTop: '40px'
        }}>
          <div style={cardStyle}>
            <FaGithub style={{ fontSize: '2rem', marginBottom: '16px' }} />
            <h3 style={cardTitleStyle}>Projeto 1</h3>
            <p style={cardTextStyle}>Um projeto de exemplo utilizando React e Tailwind CSS.</p>
            <a href="" target="_blank" rel="noopener noreferrer" style={cardLinkStyle}>Ver no GitHub</a>
          </div>

          <div style={cardStyle}>
            <FaGithub style={{ fontSize: '2rem', marginBottom: '16px' }} />
            <h3 style={cardTitleStyle}>Projeto 2</h3>
            <p style={cardTextStyle}>Um projeto de exemplo utilizando React e Tailwind CSS.</p>
            <a href="" target="_blank" rel="noopener noreferrer" style={cardLinkStyle}>Ver no GitHub</a>
          </div>

          <div style={cardStyle}>
            <FaGithub style={{ fontSize: '2rem', marginBottom: '16px' }} />
            <h3 style={cardTitleStyle}>Projeto 3</h3>
            <p style={cardTextStyle}>Um projeto de exemplo utilizando React e Tailwind CSS.</p>
            <a href="" target="_blank" rel="noopener noreferrer" style={cardLinkStyle}>Ver no GitHub</a>
          </div>
        </div>
      </section>

  
      <section id="contato" style={{ ...sectionStyle, background: '#050f0d', textAlign: 'center' }}>
        <h2 style={titleStyle}>Contato   :)</h2>

        <form onSubmit={handleSubmit} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          maxWidth: '400px',
          margin: '0 auto',
          marginTop: '32px'
        }}>
          <input
            type="text"
            name="nome"
            placeholder="Seu nome"
            value={formData.nome}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Seu email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <textarea
            name="mensagem"
            placeholder="Sua mensagem"
            value={formData.mensagem}
            onChange={handleChange}
            style={{ ...inputStyle, height: '120px', resize: 'none' }}
            required
          />
          <button type="submit" style={buttonPrimaryStyle}>Enviar Mensagem</button>
        </form>
      </section>


      <footer style={{
        background: 'linear-gradient(135deg, #00110e, #000)',
        color: '#ffffffff',
        textAlign: 'center',
        padding: '16px',
        fontSize: '14px',
        fontWeight: '300'
      }}>
        © 2025 João Vitor Carvalho — Todos os direitos reservados.
      </footer>
    </div>
  );
}

// ESTILOS
const navStyle = { background: 'linear-gradient(135deg, #00110e, #000)', padding: '16px 0', boxShadow: '0 2px 12px rgba(0, 255, 198, 0.3)' };
const ulStyle = { listStyle: 'none', display: 'flex', gap: '40px', margin: 0, padding: 0, justifyContent: 'center' };
const navLinkStyle = { color: '#fff', fontSize: '17px', textDecoration: 'none', fontWeight: '400', transition: '0.3s' };
const sectionStyle = { minHeight: '70vh', padding: '60px 24px', color: '#fff' };
const titleStyle = { fontSize: '2rem', textAlign: 'center', marginBottom: '24px', color: '#00ffc6' };
const textStyle = { maxWidth: '800px', margin: '0 auto', lineHeight: '1.6', color: '#c6fff3', textAlign: 'center' };
const sobreContainer = { textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' };
const iconContainer = { display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '20px', flexWrap: 'wrap' };
const iconStyle = { color: '#00ffc6', fontSize: '40px', transition: '0.3s', cursor: 'pointer' };
const cardStyle = { background: '#111', padding: '24px', borderRadius: '12px', width: '250px', textAlign: 'center', boxShadow: '0 4px 122px rgba(0, 255, 198, 0.3)', transition: '0.3s', cursor: 'pointer' };
const cardTitleStyle = { color: '#00ffc6', fontSize: '1.3rem', marginBottom: '12px' };
const cardTextStyle = { color: '#c6fff3', fontSize: '0.95rem', marginBottom: '16px' };
const cardLinkStyle = { color: '#00ffc6', textDecoration: 'none', fontWeight: '600' };
const inputStyle = { fontFamily: 'Montserrat, sans-serif',padding: '12px', borderRadius: '8px', border: '2px solid #00ffc6', outline: 'none', fontSize: '16px', background: '#111', color: '#fff' };
const buttonPrimaryStyle = { fontFamily: 'Montserrat, sans-serif', padding: '12px 24px', fontSize: '18px', color: '#00110e', background: '#00ffc6', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 15px rgba(0, 255, 198, 0.4)', transition: 'background 0.3s, transform 0.2s' };
const buttonSecondaryStyle = { fontFamily: 'Montserrat, sans-serif', padding: '12px 24px', fontSize: '18px', color: '#00ffc6', background: 'transparent', border: '2px solid #00ffc6', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 15px rgba(0, 255, 198, 0.4)', transition: 'background 0.3s, color 0.3s, transform 0.2s' };

export default App;
