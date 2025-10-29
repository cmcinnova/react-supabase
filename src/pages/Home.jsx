import { useState } from "react";
export default function Home () {
    const [count, setCount] = useState(0);

    function incrementar() {
        setCount(count + 1);
    }
    
    function decrementar() {
        setCount(count - 1);
    }
    
    function reset() {
        setCount(0);
    }
    return (
        <>
            <div className="p-8 text-center">
                <h2 className="text-3xl font-bold mb-4">Bienvenido al sistema de control de productos con supabase y react</h2>
                <p className="text-gray-700">Esta es la página principal creada con React, Tailwind y React Router.</p>
                
            </div>
        </>
    )
}

