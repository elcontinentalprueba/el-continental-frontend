import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import './Auth.css';

function CrearCuenta() {
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            await api.post('/register', { nombre_usuario: nombreUsuario, contrasena });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || 'Error al crear la cuenta');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="auth-section">
            <div className="auth-card">
                <h1>Crear Cuenta</h1>
                <p className="auth-subtitle">Regístrate para poder inscribir tu clan</p>

                <form onSubmit={handleSubmit}>
                    <label>Nombre de usuario</label>
                    <input
                        type="text"
                        value={nombreUsuario}
                        onChange={(e) => setNombreUsuario(e.target.value)}
                        required
                    />

                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        required
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button type="submit" className="btn-gold" disabled={cargando}>
                        {cargando ? 'Creando...' : 'Crear Cuenta'}
                    </button>
                </form>

                <p className="auth-switch">
                    ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                </p>
            </div>
        </div>
    );
}

export default CrearCuenta;