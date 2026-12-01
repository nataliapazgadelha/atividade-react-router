import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <h1>Meu Site React</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/contact">Contato</Link>
        <Link to="/user/1">Perfil (ID 1)</Link>
      </nav>
    </header>
  );
}