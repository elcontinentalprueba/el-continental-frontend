import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { token, usuario, logout } = useAuth();
    const navigate = useNavigate();
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [userMenuAbierto, setUserMenuAbierto] = useState(false);

    const handleLogout = () => {
        logout();
        setUserMenuAbierto(false);
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo">
                    <img src="/logo.jpeg" alt="Logo" className="nav-logo-img" />
                    EL CONTINENTAL
                </Link>

                <ul className={`nav-links ${menuAbierto ? 'open' : ''}`}>
                    <li><Link to="/" onClick={() => setMenuAbierto(false)}>Inicio</Link></li>
                    <li><Link to="/clanes" onClick={() => setMenuAbierto(false)}>Clanes</Link></li>
                    <li><Link to="/ranking" onClick={() => setMenuAbierto(false)}>Ranking</Link></li>
                    <li><Link to="/salas" onClick={() => setMenuAbierto(false)}>Salas</Link></li>
                    {!token ? (
                        <li>
                            <Link to="/registro-clan" className="cta-button" onClick={() => setMenuAbierto(false)}>
                                ✚ Registrar Clan
                            </Link>
                        </li>
                    ) : (
                        <li className="nav-user-menu">
                            <button
                                className="nav-user-btn"
                                onClick={() => setUserMenuAbierto((v) => !v)}
                            >
                                👤 {usuario?.nombre_usuario}
                                <span className="nav-user-arrow">{userMenuAbierto ? '▲' : '▼'}</span>
                            </button>
                            {userMenuAbierto && (
                                <div className="nav-user-dropdown">
                                    <Link
                                        to="/perfil"
                                        className="nav-dropdown-item"
                                        onClick={() => { setUserMenuAbierto(false); setMenuAbierto(false); }}
                                    >
                                        🪪 Ver Perfil
                                    </Link>
                                    {usuario?.es_admin && (
                                        <Link
                                            to="/admin"
                                            className="nav-dropdown-item nav-dropdown-admin"
                                            onClick={() => { setUserMenuAbierto(false); setMenuAbierto(false); }}
                                        >
                                            ⚙️ Panel de Admin
                                        </Link>
                                    )}
                                    <button className="nav-dropdown-item nav-dropdown-salir" onClick={handleLogout}>
                                        🚪 Cerrar Sesión
                                    </button>
                                </div>
                            )}
                        </li>
                    )}
                </ul>

                <button
                    className="hamburger"
                    onClick={() => setMenuAbierto((v) => !v)}
                    aria-label="Menú"
                >
                    <span></span><span></span><span></span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;