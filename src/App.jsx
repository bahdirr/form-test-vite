import { NavLink, Route, Routes } from 'react-router'
import './App.css'
import { Login } from './pages/Login'
import { Success } from './pages/Success'

function App() {


  return (
    <>
      <nav>
        <NavLink to="/login" end>
          Login
        </NavLink>
        <br />
        <NavLink to="/success" end>
          Succes
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="login" element={<Login />} />
        <Route path="success" element={<Success />} />
      </Routes>


    </>
  )
}

export default App
