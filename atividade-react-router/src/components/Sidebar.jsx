 import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Acesso Rápido</h3>
      <ul>
        <li><Link to="/user/10">Usuário #10</Link></li>
        <li><Link to="/user/25">Usuário #25</Link></li>
        <li><Link to="/rota-inexistente">Testar Erro 404</Link></li>
      </ul>
    </aside>
  );
}