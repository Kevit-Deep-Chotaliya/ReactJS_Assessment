
import { useState, useMemo } from "react";

const ExpensiveCalculation = () => {

    const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);
    const [counter, setCounter] = useState(0);

    const sum = useMemo(() => {
        console.log("Calculating sum...");

        let total = 0;

        for (let i = 0; i < numbers.length; i++) {
            total += numbers[i];
        }

        return total;

    }, [numbers]);

    const addNumber = () => {
        setNumbers(prev => [...prev, 60]);
    };

    return (
        <div>
            <h2>11. Expensive Calculation</h2>

            <h3>Numbers List</h3>

            {numbers.map((number, index) => (
                <span key={index}>{number} </span>
            ))}

            <h3>Sum: {sum}</h3>

            <button onClick={addNumber}>
                Add Number
            </button>

            <h3>Counter: {counter}</h3>

            <button onClick={() => setCounter(prev => prev + 1)}>
                Increase Counter
            </button>
        </div>
    );
};

export default ExpensiveCalculation;
