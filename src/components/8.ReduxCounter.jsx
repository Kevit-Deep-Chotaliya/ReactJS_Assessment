import { useDispatch, useSelector } from "react-redux"
import { increment, decrement, reset } from "../features/counter/counterSlice.js"

const ReduxCounter = () => {

    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>8. Redux Counter</h2>
            <p>Count: {count}</p>
            <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => dispatch(increment())}>
                    Increment
                </button>

                <button onClick={() => dispatch(decrement())}>
                    Decrement
                </button>

                <button onClick={() => dispatch(reset())}>
                    Reset
                </button>
            </div>
        </div>
    );
}

export default ReduxCounter