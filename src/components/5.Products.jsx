import { useState } from "react";

const Products = () => {

    const [selectedProduct, setSelectedProduct] = useState(null);

    const products = [
        {
            id: 101,
            name: "Laptop",
            price: 50000,
            description: "High performance laptop"
        },
        {
            id: 102,
            name: "Mobile",
            price: 20000,
            description: "smartphone"
        },
        {
            id: 103,
            name: "Headphones",
            price: 3000,
            description: "Wireless headphones"
        },
        {
            id: 104,
            name: "Keyboard",
            price: 1500,
            description: "Mechanical keyboard"
        }
    ];

    return (
        <div>
            <h2> 5. Products With Details</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <button
                        onClick={() => setSelectedProduct(product)}
                        style={{ display: "flex", margin: "5px" }}
                    >
                        {product.name}
                    </button>
                </div>
            ))}

            <hr />

            <h2>Product Details</h2>

            {selectedProduct && (
                <div>
                    <h3>{selectedProduct.name}</h3>
                    <p>Price: ₹{selectedProduct.price}</p>
                    <p>Description: {selectedProduct.description}</p>
                </div>
            )}
        </div>
    );
};

export default Products;
