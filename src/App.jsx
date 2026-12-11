import './App.css';
import { createContext, useState } from 'react';
import PostCard from './components/1.PostCard';
import UserGreeting from './components/2.UserGreeting';
import StatusSelection from './components/3.StatusSelection';
import NumberList from './components/4.NumberList';
import ReduxCounter from './components/8.ReduxCounter';
import Navbar from './components/9.Navbar'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ChildA from './components/7. Theme_switching/ChildA';
import ExpensiveCalculation from './components/11.ExpensiveCalculation';
import ProductList from "./components/10.ProductList";
import ProductDetails from "./pages/ProductDetails";
import Products from './components/5.Products';
import AxiosApi from './components/6.AxiosApi';

export const UserContext = createContext();
export const ThemeContext = createContext();

function App() {

    const [User, setUser] = useState({ name: "Jay" });
    const [theme, setTheme] = useState("light");

    const user = {
        name: "Avinash",
        role: "Guest"
    };

    return (
        <>
            <h1>ReactJS</h1>

            <PostCard />

            <hr />

            <UserGreeting
                name={user.name}
                role={user.role}
            />

            <hr />

            <StatusSelection />

            <hr />

            <NumberList />

            <hr />

            <Products />

            <hr />

            <AxiosApi />

            <hr />

            <div>
                <UserContext.Provider value={User}>
                    <ThemeContext.Provider value={{ theme, setTheme }}>

                        <div
                            id="container"
                            style={{
                                backgroundColor: theme === 'light'
                                    ? 'beige'
                                    : 'darkgrey'
                            }}
                        >
                            <ChildA />
                        </div>

                    </ThemeContext.Provider>
                </UserContext.Provider>
            </div>

            <hr />

            <ReduxCounter />

            <hr />

            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </BrowserRouter>

            <hr />

            <BrowserRouter>

                <nav>
                    <Link to="/">Home</Link>
                </nav>

                <Routes>

                    <Route
                        path="/"
                        element={<ProductList />}
                    />

                    <Route
                        path="/products/:id"
                        element={<ProductDetails />}
                    />

                </Routes>

            </BrowserRouter>

            <hr />

            <ExpensiveCalculation />

        </>
    );
}

export default App;



