import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminRoute({ children }) {
    const { token, usuario } = useAuth();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (!usuario?.es_admin) {
        return (
            <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--gold)', fontFamily: "'Bebas Neue', cursive", letterSpacing: '2px' }}>
                    Acceso Denegado
                </h1>
                <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>
                    No tienes permisos de administrador.
                </p>
            </div>
        );
    }

    return children;
}

export default AdminRoute;