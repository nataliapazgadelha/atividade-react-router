import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <h2>404 - Página Não Encontrada</h2>
      <p>A rota que você tentou acessar não existe.</p>
      <Link to="/">Voltar para a Página Inicial</Link>
    </section>
  );
}