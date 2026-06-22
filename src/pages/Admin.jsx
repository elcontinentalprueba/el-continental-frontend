import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Admin.css';

const ADMIN_SALAS = [
    { key: 'zguerra', nombre: 'Zona de Guerra' },
    { key: 'zletal', nombre: 'Zona Letal' },
    { key: 'zxtreme', nombre: 'Zona Xtreme' },
    { key: 'islaexterminio', nombre: 'Isla Exterminio' },
];

function Admin() {
    const { token } = useAuth();
    const [clanes, setClanes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [expandido, setExpandido] = useState(null);
    const [medallasPorSala, setMedallasPorSala] = useState({});
    const [cargandoDetalle, setCargandoDetalle] = useState(false);
    const [guardandoSala, setGuardandoSala] = useState(null);
    const [borrandoId, setBorrandoId] = useState(null);
    const [confirmarBorrar, setConfirmarBorrar] = useState(null);
    const [mensaje, setMensaje] = useState('');

    const cargarClanes = () => {
        setCargando(true);
        api.get('/clanes')
            .then((res) => setClanes(res.data.clanes))
            .catch((err) => console.error('Error cargando clanes:', err))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargarClanes(); }, []);

    const toggleExpandir = async (clan) => {
        if (expandido === clan.id) { setExpandido(null); return; }
        setExpandido(clan.id);
        setCargandoDetalle(true);
        try {
            const res = await api.get(`/clanes/${clan.id}`);
            const base = {};
            ADMIN_SALAS.forEach((s) => {
                const encontrada = res.data.medallas.find((m) => m.sala === s.key);
                base[s.key] = {
                    oro: encontrada?.oro ?? 0,
                    plata: encontrada?.plata ?? 0,
                    bronce: encontrada?.bronce ?? 0,
                };
            });
            setMedallasPorSala((prev) => ({ ...prev, [clan.id]: base }));
        } catch (err) {
            console.error('Error cargando detalle del clan:', err);
        } finally {
            setCargandoDetalle(false);
        }
    };

    const handleCampo = (clanId, salaKey, campo, valor) => {
        setMedallasPorSala((prev) => ({
            ...prev,
            [clanId]: {
                ...prev[clanId],
                [salaKey]: { ...prev[clanId]?.[salaKey], [campo]: valor },
            },
        }));
    };

    const guardarSala = async (clanId, salaKey) => {
        setMensaje('');
        setGuardandoSala(`${clanId}-${salaKey}`);
        try {
            const datos = medallasPorSala[clanId]?.[salaKey] || { oro: 0, plata: 0, bronce: 0 };
            await api.patch(
                `/clanes/${clanId}/medallas/${salaKey}`,
                {
                    oro: parseInt(datos.oro, 10) || 0,
                    plata: parseInt(datos.plata, 10) || 0,
                    bronce: parseInt(datos.bronce, 10) || 0,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMensaje('Medallas actualizadas');
            cargarClanes();
        } catch (err) {
            setMensaje(err.response?.data?.error || 'Error al guardar');
        } finally {
            setGuardandoSala(null);
        }
    };

    const borrarClan = async (clanId) => {
        setBorrandoId(clanId);
        setMensaje('');
        try {
            const res = await api.delete(`/clanes/${clanId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setMensaje(res.data.mensaje || 'Clan eliminado');
            setConfirmarBorrar(null);
            setExpandido(null);
            cargarClanes();
        } catch (err) {
            setMensaje(err.response?.data?.error || 'Error al borrar');
        } finally {
            setBorrandoId(null);
        }
    };

    return (
        <div className="admin-section">
            <div className="admin-header">
                <h1>Panel de Admin</h1>
                <p>Gestión de medallas por clan y por sala</p>
            </div>

            {mensaje && <div className="admin-mensaje">{mensaje}</div>}

            {cargando ? (
                <p className="admin-cargando">Cargando clanes...</p>
            ) : (
                <div className="admin-tabla">
                    {clanes.map((clan) => (
                        <div className="admin-clan-bloque" key={clan.id}>
                            <div className="admin-fila-clan">
                                <div className="admin-col-clan" onClick={() => toggleExpandir(clan)} style={{ cursor: 'pointer', flex: 1 }}>
                                    <span className="admin-clan-nombre">{clan.nombre_clan}</span>
                                    <span className="admin-clan-tag">{clan.tag_clan} · {clan.codigo_clan}</span>
                                </div>
                                <div className="admin-col-total" onClick={() => toggleExpandir(clan)} style={{ cursor: 'pointer' }}>
                                    🥇 {clan.oro} &nbsp; 🥈 {clan.plata} &nbsp; 🥉 {clan.bronce}
                                </div>
                                <div className="admin-col-acciones">
                                    <div className="admin-col-toggle" onClick={() => toggleExpandir(clan)} style={{ cursor: 'pointer' }}>
                                        {expandido === clan.id ? '▲' : '▼'}
                                    </div>
                                    {confirmarBorrar === clan.id ? (
                                        <div className="admin-confirmar-borrar">
                                            <span>¿Confirmar?</span>
                                            <button
                                                className="admin-btn-borrar-si"
                                                onClick={() => borrarClan(clan.id)}
                                                disabled={borrandoId === clan.id}
                                            >
                                                {borrandoId === clan.id ? '...' : 'Sí'}
                                            </button>
                                            <button
                                                className="admin-btn-borrar-no"
                                                onClick={() => setConfirmarBorrar(null)}
                                            >
                                                No
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            className="admin-btn-borrar"
                                            onClick={() => setConfirmarBorrar(clan.id)}
                                            title="Borrar clan"
                                        >
                                            🗑️
                                        </button>
                                    )}
                                </div>
                            </div>

                            {expandido === clan.id && (
                                <div className="admin-salas-grid">
                                    {cargandoDetalle ? (
                                        <p className="admin-cargando">Cargando salas...</p>
                                    ) : (
                                        ADMIN_SALAS.map((sala) => {
                                            const datos = medallasPorSala[clan.id]?.[sala.key] || { oro: 0, plata: 0, bronce: 0 };
                                            const llave = `${clan.id}-${sala.key}`;
                                            return (
                                                <div className="admin-sala-card" key={sala.key}>
                                                    <div className="admin-sala-nombre">{sala.nombre}</div>
                                                    <div className="admin-sala-campos">
                                                        <label>🥇<input type="number" min="0" value={datos.oro} onChange={(e) => handleCampo(clan.id, sala.key, 'oro', e.target.value)} /></label>
                                                        <label>🥈<input type="number" min="0" value={datos.plata} onChange={(e) => handleCampo(clan.id, sala.key, 'plata', e.target.value)} /></label>
                                                        <label>🥉<input type="number" min="0" value={datos.bronce} onChange={(e) => handleCampo(clan.id, sala.key, 'bronce', e.target.value)} /></label>
                                                    </div>
                                                    <button className="admin-btn-guardar" onClick={() => guardarSala(clan.id, sala.key)} disabled={guardandoSala === llave}>
                                                        {guardandoSala === llave ? 'Guardando...' : 'Guardar'}
                                                    </button>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Admin;