import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import AnimationView from './pages/animation-view'

function App() {
  return (
    <BrowserRouter>
      <div className="max-w-480 mx-auto container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/animation/:id" element={<AnimationView />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
