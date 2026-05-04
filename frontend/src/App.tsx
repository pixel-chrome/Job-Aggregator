import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login.tsx';
import Landing from './pages/Landing.tsx';
import PagePrincipale from './pages/page_principale';

export default function App() {
  return (
    <div className="h-screen w-full bg-black overflow-y-auto">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login mode="login" />} />
          <Route path="/register" element={<Login mode="register" />} />
          <Route path="/dashboard" element={<PagePrincipale />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}