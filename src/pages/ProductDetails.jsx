
import { useParams } from "react-router-dom";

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
        description: "Latest smartphone"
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

const ProductDetails = () => {

    const { id } = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return <h2>Product not found!</h2>;
    }

    return (
        <div>
            <h2>Product Details</h2>

            <h3>{product.name}</h3>
            <p>Product ID: {product.id}</p>
            <p>Price: ₹{product.price}</p>
            <p>Description: {product.description}</p>
        </div>
    );
};

export default ProductDetails;
