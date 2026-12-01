import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h2>Página Inicial (Home)</h2>
      <p>Bem-vindo à aplicação com rotas dinâmicas e carregamento otimizado.</p>
      <div className="page-links">
        <Link to="/about">Ir para Sobre →</Link>
        <Link to="/contact">Ir para Contato →</Link>
      </div>
    </section>
  );
}