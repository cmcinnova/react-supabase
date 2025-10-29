export default function Contacto () {
    return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-bold mb-4">Contáctanos</h2>
      <form className="max-w-md mx-auto bg-white shadow p-6 rounded-lg space-y-4">
        <input type="text" placeholder="Tu nombre" className="w-full border rounded p-2" />
        <input type="email" placeholder="Tu correo" className="w-full border rounded p-2" />
        <textarea placeholder="Mensaje" className="w-full border rounded p-2 h-24"></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Enviar</button>
      </form>
    </div>
  );
}