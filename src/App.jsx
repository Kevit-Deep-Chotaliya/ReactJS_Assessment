import './App.css'
import PostCard from './components/1.PostCard'
import UserGreeting from './components/2.UserGreeting';
import StatusSelection from './components/3.StatusSelection';
import NumberList from './components/4.NumberList';
import User from './components/6.AxiosApi'
import ReduxCounter from './components/8.ReduxCounter'
import Navbar from './components/9.Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {

  const user = {
    name: "Avinash",
    role: "Guest"
  };

  return (
    <>
      <div>Project</div>

      <PostCard />
      <hr />
      <div>
        <h2>2. User Dashboard</h2>

        <UserGreeting
          name={user.name}
          role={user.role}
        />
      </div>
      <hr />
      <StatusSelection />
      <hr />
      <NumberList />
      <hr />
      <User />
      <hr />
      <ReduxCounter />
      <hr />

      <BrowserRouter>
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/profile" element={<Profile />} />

            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </BrowserRouter>


    </>
  )
}

export default App;





