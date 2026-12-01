import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section>
      <h2>Sobre o Projeto</h2>
      <p>Este projeto utiliza React Router DOM, componentes de Layout e Lazy Loading com React.Suspense.</p>
      <div className="page-links">
        <Link to="/">← Voltar para Home</Link>
        <Link to="/contact">Ir para Contato →</Link>
      </div>
    </section>
  );
}