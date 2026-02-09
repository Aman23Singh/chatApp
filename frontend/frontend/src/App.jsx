import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './page/Home.jsx'
import About from './page/About.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Login from './page/Login.jsx'
import Register from './page/Register.jsx'
import Chat from './page/Chat.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* <Route path="/chat" element={<Chat />} /> */}
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

      </Routes>

      <Footer />
    </>
  )
}

export default App
