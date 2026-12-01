import { useParams, Link } from 'react-router-dom';

export default function UserProfile() {
  const { id } = useParams();

  return (
    <section>
      <h2>Perfil do Usuário</h2>
      <p>Exibindo dados dinâmicos carregados pela URL para o <strong>Usuário ID: {id}</strong>.</p>
      <div className="page-links">
        <Link to="/user/99">Ver Usuário #99</Link>
        <Link to="/">← Voltar para Home</Link>
      </div>
    </section>
  );
}