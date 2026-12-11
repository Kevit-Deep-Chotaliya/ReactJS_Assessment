import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from '../features/counter/counterSlice.js'
import axios from "axios";

export const store = configureStore({
    reducer: {
        counter: CounterReducer
    }
})
