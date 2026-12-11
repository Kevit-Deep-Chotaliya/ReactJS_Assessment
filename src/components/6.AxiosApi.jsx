import { useEffect, useState } from "react";
import axios from "axios";

const AxiosApi = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get(
                    "https://jsonplaceholder.typicode.com/users/1"
                );

                setUser(response.data);
            } catch (error) {
                setError("Failed to fetch user");
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return <h3>Loading...</h3>;
    }

    if (error) {
        return <h3>{error}</h3>;
    }

    return (
        <div>
            <h2>6. Axios API (User Information)</h2>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>
    );
};

export default AxiosApi;
