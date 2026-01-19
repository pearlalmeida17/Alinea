import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useData } from './context/DataContext'
import { useAuth } from './context/AuthContext'


function App() {
  const { data, getData, postData } = useData();
  const { user, login, logout } = useAuth();

  useEffect(() => {
    console.log("Current user:", user);
    console.log("Current data:", data);
  }, [user, data]);

  const handleLogin = () => {
    login({ name: 'John Doe', email: 'john.doe@example.com' });
  }

  const handleData = () => {
    getData();
  }
  return (
    <>
      <div>
        {user ? (
          <>
            <p>Welcome, {user.name}!</p>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <div>Hello, Guest! Please log in.</div>
        )}
      </div>
      <div>
        <button onClick={handleLogin}>Login</button>
      </div>
      
      <hr/>

      <div>
        <pre>{JSON.stringify(data, null, 2)}</pre>
        <button onClick={handleData}>Get Data</button>
      </div>

    </>
  )
}

export default App
