import './App.css'
import Register from './pages/register'
import Home from './pages/Home'
import Login from './pages/login'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Profile from './pages/Profile'
import Post from './pages/Post'
import Currency from './pages/Currency'
import CurrencyDetail from './pages/Currencydetails'
import Start from './pages/start'
import Order from './pages/order'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Start/>} />
          <Route path="/home" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/post" element={<Post />} />
          <Route path="/currency" element={<Currency />} />
          <Route path="/currency/:id" element={<CurrencyDetail />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
