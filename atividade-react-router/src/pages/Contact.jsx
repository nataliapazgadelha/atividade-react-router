import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <section>
      <h2>Contato</h2>
      <p>Entre em contato pelo e-mail: contato@exemplo.com</p>
      <div className="page-links">
        <Link to="/">← Voltar para Home</Link>
        <Link to="/about">Ir para Sobre →</Link>
      </div>
    </section>
  );
}