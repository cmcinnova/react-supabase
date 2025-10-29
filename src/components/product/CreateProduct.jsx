import { supabase } from "../../supabaseClient";
import { useState, useEffect } from "react";

export default function CreateProduct({ editProduct, openModal, onCloseModal, onFinish }) {

    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [brand, setBrand] = useState('');
    const [price_cost, setPriceCost] = useState('');
    const [price_sale, setPriceSale] = useState('');
    const [stock, setStock] = useState('');
    const [status, setStatus] = useState(true);
    const [image, setImage] = useState('');
    const [error, setError] = useState("");

    // Cargar los datos si se va a editar
    useEffect(() => {
        if (editProduct) {
            setName(editProduct.name || '');
            setCategory(editProduct.category || '');
            setBrand(editProduct.brand || '');
            setImage(editProduct.image || '');
            setPriceCost(editProduct.price_cost || '');
            setPriceSale(editProduct.price_sale || '');
            setStock(editProduct.stock || '');
            setStatus(editProduct.status ?? true);
        } else {
            resetForm();
        }
    }, [editProduct]);

    // Limpiar formulario
    function resetForm() {
        setName('');
        setCategory('');
        setBrand('');
        setImage('');
        setPriceCost('');
        setPriceSale('');
        setStock('');
        setStatus(true);
        setError('');
    }

    // Guardar producto (crear o actualizar)
    async function handleSubmit(e) {
        e.preventDefault();

        if (!name || !category || !brand || !price_cost || !price_sale || !stock) {
            setError("Todos los campos son obligatorios");
            return;
        }

        try {
            if (editProduct) {
                const { error } = await supabase.from('product').update({
                    name,
                    category,
                    brand,
                    image,
                    price_cost,
                    price_sale,
                    stock,
                    status,
                }).eq('id', editProduct.id);

                if (error) throw error;
                alert("✅ Producto actualizado correctamente");
            } else {
                const { error } = await supabase.from('product').insert([{
                    name,
                    category,
                    brand,
                    image,
                    price_cost,
                    price_sale,
                    stock,
                    status,
                }]);
                if (error) throw error;
                alert("Producto creado correctamente");
            }

            resetForm();
            onFinish(); // actualizar lista en el padre
            onCloseModal(); // cerrar modal

        } catch (err) {
            setError("Error: " + err.message);
        }
    }
    
    // Cerrar modal
    function handleClose() {
        resetForm();
        onCloseModal();
    }

    // Si el modal no está abierto, no se renderiza
    if (!openModal) return null;

    // Modal visible
    return (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 z-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-[500px] relative">
                <h4 className="text-2xl font-bold mb-4 mt-2 text-left">
                    {editProduct ? 'Editar Producto' : 'Nuevo Producto'}
                </h4>

                {error && <p className="text-red-500 mb-2 text-sm">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="name" className="text-left text-gray-700">Nombre</label>
                        <input
                            type="text"
                            id="name"
                            className="border border-gray-300 rounded p-2"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="brand" className="text-left text-gray-700">Marca</label>
                        <input
                            type="text"
                            id="brand"
                            className="border border-gray-300 rounded p-2"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="category" className="text-left text-gray-700">Categoría</label>
                        <input
                            type="text"
                            id="category"
                            className="border border-gray-300 rounded p-2"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="price_cost" className="text-left text-gray-700">Precio costo</label>
                        <input
                            type="number"
                            id="price_cost"
                            className="border border-gray-300 rounded p-2"
                            value={price_cost}
                            onChange={(e) => setPriceCost(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="price_sale" className="text-left text-gray-700">Precio venta</label>
                        <input
                            type="number"
                            id="price_sale"
                            className="border border-gray-300 rounded p-2"
                            value={price_sale}
                            onChange={(e) => setPriceSale(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-2 mb-3">
                        <label htmlFor="stock" className="text-left text-gray-700">Stock</label>
                        <input
                            type="number"
                            id="stock"
                            className="border border-gray-300 rounded p-2"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center mb-4">
                        <label htmlFor="status" className="text-left text-gray-700 mr-3">Estado</label>
                        <input
                            type="checkbox"
                            id="status"
                            checked={status}
                            onChange={(e) => setStatus(e.target.checked)}
                        />
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                            onClick={handleClose}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            {editProduct ? 'Actualizar producto' : ' Guardar producto'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
