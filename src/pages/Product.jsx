import { supabase } from "../supabaseClient";
import { useState, useEffect } from "react";
import ProductList from "../components/product/ProductList";
import CreateProduct from "../components/product/CreateProduct";

export default function Product() {
	const [products, setProducts] = useState([]);
	const [editProduct, setEditProduct] = useState(null);
	const [modalOpen, setModalOpen] = useState(false);
	const [loading, setLoading] = useState(true);

	async function fetchProductos() {
		setLoading(true);
		try {
			const { data } = await supabase.from("product").select("*").order("id", { ascending: false });;
			setProducts(data || []);
		} catch (error) {
			console.error('Error al cargar los productos:', error);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchProductos();
	}, []);

	// eliminar producto
	async function onDeleteProduct(id) {
		try {
			const { error } = await supabase.from('product').delete().eq('id', id);
			if (error) throw error;
			fetchProductos();
		} catch (error) {
			console.error('Error al eliminar el producto:', error);
		}
	}

	return (
		<div className="p-8 text-center">
			<ProductList
				products={products}
				loading={loading}
				onEditProduct={(product) => {
					setEditProduct(product);
					setModalOpen(true);
				}}
				onModalCreate={() => {
					setEditProduct(null);
					setModalOpen(true);
				}}
				onDeleteProduct={onDeleteProduct}
			/>

			<CreateProduct
				editProduct={editProduct}
				openModal={modalOpen}
				onCloseModal={() => setModalOpen(false)}
				onFinish={() => {
					fetchProductos();
					setModalOpen(false);
					setEditProduct(null);
				}}
			/>
		</div>
	);
}
