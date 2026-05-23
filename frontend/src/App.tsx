import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Dashboard from './pages/Dashboard'
import Timeline from './pages/Timeline'
import AddApp from './pages/AddApp'

const App = () => (
  <>
    <NavBar />
    <main className="pt-14 md:pt-0 md:ml-[280px] min-h-screen p-4 sm:p-6 md:p-8">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/apps/new" element={<AddApp />} />
        <Route path="/apps/:id" element={<Timeline />} />
      </Routes>
    </main>
  </>
)

export default App
