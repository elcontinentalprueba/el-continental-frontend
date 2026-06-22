import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import './ClanDetalle.css';

const SALAS_DISPLAY = {
    zguerra: { nombre: 'Zona de Guerra', icono: '⚔️' },
    zletal: { nombre: 'Zona Letal', icono: '💥' },
    zxtreme: { nombre: 'Zona Xtreme', icono: '⚡' },
    islaexterminio: { nombre: 'Isla Exterminio', icono: '🔫' },
};

function ClanDetalle() {
    const { id } = useParams();
    const [clan, setClan] = useState(null);
    const [medallas, setMedallas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        setCargando(true);
        setError(false);
        api.get(`/clanes/${id}`)
            .then((res) => {
                setClan(res.data.clan);
                setMedallas(res.data.medallas);
            })
            .catch((err) => {
                console.error('Error cargando clan:', err);
                setError(true);
            })
            .finally(() => setCargando(false));
    }, [id]);

    if (cargando) {
        return <div className="clan-detalle-cargando">⏳ Cargando detalles del clan...</div>;
    }

    if (error || !clan) {
        return (
            <div className="clan-detalle-error">
                <h2>No se encontró este clan</h2>
                <Link to="/clanes" className="btn-secondary">Volver a Clanes</Link>
            </div>
        );
    }

    const totales = medallas.reduce(
        (acc, m) => ({ oro: acc.oro + m.oro, plata: acc.plata + m.plata, bronce: acc.bronce + m.bronce }),
        { oro: 0, plata: 0, bronce: 0 }
    );

    return (
        <div className="clan-detalle-container">
            <div className="clan-detalle-breadcrumb">
                <Link to="/">Inicio</Link> / <Link to="/clanes">Clanes</Link> / <span>{clan.nombre_clan}</span>
            </div>

            <div className="clan-detalle-header">
                {clan.logo_url ? (
                    <img src={`http://localhost:5000${clan.logo_url}`} alt={clan.nombre_clan} className="clan-detalle-logo" />
                ) : (
                    <div className="clan-detalle-logo clan-detalle-logo-placeholder">{clan.tag_clan?.[0] || '?'}</div>
                )}
                <div className="clan-detalle-info">
                    <h1>{clan.nombre_clan}</h1>
                    <p className="clan-detalle-tag">{clan.tag_clan}</p>
                    <p className="clan-detalle-id">ID: {clan.codigo_clan}</p>
                </div>
            </div>

            <div className="clan-detalle-seccion">
                <h2 className="clan-detalle-seccion-titulo">🏆 Trofeos Totales</h2>
                <div className="trofeos-grid">
                    <div className="trofeo-item">
                        <div className="trofeo-icon">🥇</div>
                        <div className="trofeo-label">Oro</div>
                        <div className="trofeo-count">{totales.oro}</div>
                    </div>
                    <div className="trofeo-item">
                        <div className="trofeo-icon">🥈</div>
                        <div className="trofeo-label">Plata</div>
                        <div className="trofeo-count">{totales.plata}</div>
                    </div>
                    <div className="trofeo-item">
                        <div className="trofeo-icon">🥉</div>
                        <div className="trofeo-label">Bronce</div>
                        <div className="trofeo-count">{totales.bronce}</div>
                    </div>
                </div>
            </div>

            <div className="clan-detalle-seccion">
                <h2 className="clan-detalle-seccion-titulo">📊 Podio por Sala</h2>
                <div className="podio-salas-grid">
                    {Object.entries(SALAS_DISPLAY).map(([key, info]) => {
                        const datos = medallas.find((m) => m.sala === key) || { oro: 0, plata: 0, bronce: 0 };
                        return (
                            <div className="podio-sala-card" key={key}>
                                <div className="podio-sala-nombre">{info.icono} {info.nombre}</div>
                                <div className="podio-sala-medallas">
                                    <div className="podio-medalla">🥇 <span>{datos.oro}</span></div>
                                    <div className="podio-medalla">🥈 <span>{datos.plata}</span></div>
                                    <div className="podio-medalla">🥉 <span>{datos.bronce}</span></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <Link to="/clanes" className="btn-regresar">← Volver a Clanes</Link>
        </div>
    );
}

export default ClanDetalle;