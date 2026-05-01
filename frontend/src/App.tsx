import { Routes, Route } from 'react-router-dom'
import PagePrincipale from './pages/page_principale'
import { Login } from './pages/Login'

function App() {
  return (
    <Routes>
      <Route path="/" element={<PagePrincipale />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App;