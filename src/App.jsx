import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import Home from './pages/Home'
import FranchisePage from './pages/FranchisePage'
import './index.css'

function App() {
  return (
    <div>
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/franchise/:id" element={<FranchisePage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App