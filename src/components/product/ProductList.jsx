export default function ProductList({ products, loading, error, onEditProduct,onModalCreate, onDeleteProduct}) {
   // para el modal crear: crea el prop igual al onclick del button
    return (
        <div className="p-8 text-center">
            <div className="w-full justify-center gap-12">
                <h1 className="text-3xl font-bold mb-4  text-center mt-6">LISTADO DE PRODUCTOS CON SUPABASE </h1>
                <button className="bg-blue-500 text-white px-4 py-2 h-10 rounded hover:bg-blue-600 cursor-pointer"   onClick={() => onModalCreate()}>Nuevo Producto</button>
                {loading && <p className="text-gray-500 text-left">Cargando productos...</p>}
                {error && <p className="text-red-500">Error: {error.message}</p>}
                <table className="table-auto w-full border-collapse border border-gray-200 mt-6">
                    <thead className="text-left bg-gray-200 rounded">
                        <tr className="border-gray-200">
                            <th className="px-4 py-2">ID</th>
                            <th className="px-4 py-2">Nombre</th>
                            <th className="px-4 py-2">categoria</th>
                            <th className="px-4 py-2">marca</th>
                            <th className="px-4 py-2">imagen</th>
                            <th className="px-4 py-2">precio costo</th>
                            <th className="px-4 py-2">precio venta</th>
                            <th className="px-4 py-2">stock</th>
                            <th className="px-4 py-2">estado</th>
                            <th className="px-4 py-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="text-left">
                        {products.map((product) => (
                            <tr key={product.id} className="border-b-1 border-gray-400">
                                <td className="px-4 py-2 border border-gray-400">{product.id}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.name}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.category}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.brand}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.image}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.price_cost}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.price_sale}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.stock}</td>
                                <td className="px-4 py-2 border border-gray-400">{product.status ? 'Activo' : 'Inactivo'}</td>
                                <td className="px-4 py-2 border border-gray-400">
                                    <button className="bg-blue-500 text-white px-4 py-2 h-10 rounded hover:bg-blue-600 cursor-pointer" onClick={() => onEditProduct(product)}>Editar</button>
                                    <button className="bg-red-500 text-white px-4 py-2 h-10 rounded hover:bg-red-600 cursor-pointer mx-2" onClick={() => onDeleteProduct(product.id)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
        </div>
    )
}


