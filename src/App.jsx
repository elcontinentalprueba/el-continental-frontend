import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CrearCuenta from './pages/CrearCuenta';
import Login from './pages/Login';
import RegistroClan from './pages/RegistroClan';
import Terminos from './pages/Terminos';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import Footer from './components/Footer';
import Clanes from './pages/Clanes';
import Ranking from './pages/Ranking';
import Salas from './pages/Salas';
import SalaDetalle from './pages/SalaDetalle';
import Admin from './pages/Admin';
import AdminRoute from './components/AdminRoute';
import ClanDetalle from './pages/ClanDetalle';
import TorneoBR from './pages/TorneoBR';
import Perfil from './pages/Perfil';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crear-cuenta" element={<CrearCuenta />} />
        <Route path="/login" element={<Login />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route
          path="/registro-clan"
          element={
            <ProtectedRoute>
              <RegistroClan />
            </ProtectedRoute>
          }
        />
        <Route path="/clanes" element={<Clanes />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/salas" element={<Salas />} />
        <Route path="/salas/:slug" element={<SalaDetalle />} />
        <Route path="/clanes/:id" element={<ClanDetalle />} />
        <Route path="/torneo-br" element={<TorneoBR />} />
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
        <Route
    path="/admin"
    element={
        <AdminRoute>
          
            <Admin />
        </AdminRoute>
    }
/>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;