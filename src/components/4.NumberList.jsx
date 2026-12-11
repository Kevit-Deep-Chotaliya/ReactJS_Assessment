import { useMemo, useState } from "react";

const NumberList = () => {

    const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);

    const handleDelete = (selectedNumber) => {
        setNumbers(prevNum =>
            prevNum.filter(number => number !== selectedNumber)
        );
    };

    return (
        <div>
            <h2>4. Number List</h2>

            {numbers.map((number) => (
                <div key={number}>
                    <span>{number}</span>

                    <button 
                        onClick={() => handleDelete(number)}
                        style={{color:"red", backgroundColor: "white", margin: "5px"}}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NumberList;




