import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import FittingRoom from './features/fitting/pages/FittingRoom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Routes></Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fittingroom" element={<FittingRoom />} />
      </Routes>
    </Router>
  )
}

export default App
