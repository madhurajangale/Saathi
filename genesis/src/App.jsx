import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Home from './pages/Home.jsx';
import './index.css';
import LandingPage from '../../genesis/src/pages/LandingPage.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Home />} />
        </Routes>
      </BrowserRouter>
      
        
    </>
  )
}

export default App
