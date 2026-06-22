import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchTorneos } from '../utils/torneos';
import './TorneoBR.css';

function TorneoBR() {
    const [torneos, setTorneos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetchTorneos()
            .then(setTorneos)
            .catch((err) => {
                console.error('Error cargando torneos:', err);
                setError(true);
            })
            .finally(() => setCargando(false));
    }, []);

    const hoy = new Date();

    return (
        <>
            <div className="tbr-hero">
                <h1>🏆 Torneos Battle Royale</h1>
                <p>El Continental · Historial y próximas fechas de competencia BR</p>
            </div>

            <div className="tbr-grid">
                {cargando ? (
                    <div className="error-message">⏳ Cargando torneos...</div>
                ) : error ? (
                    <div className="error-message">❌ Error al cargar los torneos</div>
                ) : torneos.length === 0 ? (
                    <div className="error-message">⚠️ No hay torneos disponibles</div>
                ) : (
                    torneos.map((t, i) => {
                        const fechaTorneo = t.fecha ? new Date(t.fecha + 'T23:59:59') : null;
                        const fechaValida = fechaTorneo && !isNaN(fechaTorneo.getTime());
                        const fechaFormato = fechaValida
                            ? fechaTorneo.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
                            : '⚠️ Fecha inválida';
                        const pasado = fechaValida ? fechaTorneo < hoy : false;
                        const estado = pasado ? 'finalizado' : 'proximo';
                        const estadoTxt = pasado ? 'FINALIZADO' : 'PRÓXIMO';
                        const numTorneo = torneos.length - i;

                        return (
                            <div className={`tbr-card ${pasado ? '' : 'es-proximo'}`} key={i}>
                                <img
                                    className="tbr-img"
                                    src={t.imagen}
                                    alt={`Torneo BR ${numTorneo}`}
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                                <div className="tbr-body">
                                    <div className="tbr-num">TORNEO BR · #{numTorneo}</div>
                                    <div className="tbr-fecha">
                                        <span>📅</span>
                                        <span>{fechaFormato}{t.hora ? ` · 🕗 ${t.hora}` : ''}</span>
                                    </div>
                                    {t.tags.length > 0 && (
                                        <div className="tbr-tags">
                                            {t.tags.map((tag, j) => (
                                                <span className="torneo-tag" key={j}>{tag}</span>
                                            ))}
                                        </div>
                                    )}
                                    <div className={`tbr-badge ${estado}`}>
                                        <span className="tbr-dot"></span>
                                        <span>{estadoTxt}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            <Link to="/salas" className="tbr-back">↩️ Volver a Salas</Link>
        </>
    );
}

export default TorneoBR;