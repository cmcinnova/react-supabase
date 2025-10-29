import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Mi Página React</h1>
      <ul className="flex gap-4">
        <li><Link to="/" className="hover:text-gray-200">Inicio</Link></li>
        <li><Link to="/product" className="hover:text-gray-200">Productos</Link></li>
        <li><Link to="/contacto" className="hover:text-gray-200">Contacto</Link></li>
      </ul>
    </nav>
  );
}
