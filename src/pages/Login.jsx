import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

function Login() {
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            const res = await api.post('/login', { nombre_usuario: nombreUsuario, contrasena });
            login(res.data.token, res.data.usuario);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Error al iniciar sesión');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="auth-section">
            <div className="auth-card">
                <h1>Iniciar Sesión</h1>
                <p className="auth-subtitle">Entra a tu cuenta para registrar tu clan</p>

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
                        {cargando ? 'Entrando...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <p className="auth-switch">
                    ¿No tienes cuenta? <Link to="/crear-cuenta">Créala aquí</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;