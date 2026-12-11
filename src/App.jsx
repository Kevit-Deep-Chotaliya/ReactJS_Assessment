import './App.css'
import PostCard from './components/1.PostCard'
import UserGreeting from './components/2.UserGreeting';
import StatusSelection from './components/3.StatusSelection';
import User from './components/6.AxiosApi'
import ReduxCounter from './components/8.ReduxCounter'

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
      <User />
      <hr />
      <ReduxCounter />


    </>
  )
}

export default App


