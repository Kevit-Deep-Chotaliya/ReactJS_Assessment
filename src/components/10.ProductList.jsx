import { useNavigate } from "react-router-dom";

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

const ProductList = () => {

    const navigate = useNavigate();

    return (
        <div>
            <h2>10. Product List</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.name}</h3>
                    <p>Price: ₹{product.price}</p>

                    <button
                        onClick={() =>
                            navigate(`/products/${product.id}`)
                        }
                    >
                        View Details
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
};

export default ProductList;
