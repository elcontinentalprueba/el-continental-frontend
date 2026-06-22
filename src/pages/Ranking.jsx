import { useState, useEffect } from 'react';
import { fetchSheetData } from '../utils/sheets';
import { SALAS_RANKING, parseSalaRanking } from '../data/salasRanking';
import './Ranking.css';

function Ranking() {
    const [salaActiva, setSalaActiva] = useState(SALAS_RANKING[0].key);
    const [items, setItems] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const sala = SALAS_RANKING.find((s) => s.key === salaActiva);
        if (!sala) return;

        setCargando(true);
        setError('');

        fetchSheetData(sala.url)
            .then((data) => setItems(parseSalaRanking(sala, data)))
            .catch((err) => {
                console.error('Error cargando ranking:', err);
                setError('No se pudo cargar el ranking de esta sala.');
                setItems([]);
            })
            .finally(() => setCargando(false));
    }, [salaActiva]);

    const medallas = ['🥇', '🥈', '🥉'];
    const salaInfo = SALAS_RANKING.find((s) => s.key === salaActiva);

    return (
        <>
            <section className="hero hero-ranking">
                <div className="hero-content">
                    <h1>🏆 RANKING CONTINENTAL</h1>
                    <p>Las mejores posiciones de cada sala, semana a semana</p>
                    <div className="hero-underline"></div>
                </div>
            </section>

            <div className="filtros-section">
                <div className="filtros-wrapper">
                    <div className="filtros-header">
                        <h2>Selecciona una Sala</h2>
                        <span className="filtros-count">{SALAS_RANKING.length} salas disponibles</span>
                    </div>
                    <div className="filtros-container">
                        {SALAS_RANKING.map((sala) => (
                            <button
                                key={sala.key}
                                className={`filtro-btn ${salaActiva === sala.key ? 'active' : ''}`}
                                onClick={() => setSalaActiva(sala.key)}
                            >
                                <span className="filtro-icon">{sala.icono}</span>
                                <span className="filtro-text">{sala.nombre}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="ranking-section">
                <div className="ranking-container">
                    {cargando ? (
                        <div className="loading-message">⏳ Cargando rankings...</div>
                    ) : error ? (
                        <div className="error-message">❌ {error}</div>
                    ) : items.length === 0 ? (
                        <div className="error-message">Sin datos para esta sala esta semana</div>
                    ) : (
                        items.map((clan, i) => {
                            const pos = i + 1;
                            const topCl = pos <= 3 ? `top-${pos}` : '';
                            const posLabel = medallas[i] || pos;
                            return (
                                <div className={`ranking-item no-logo ${topCl}`} key={i}>
                                    <div className="ranking-posicion">{posLabel}</div>
                                    <div className="ranking-info">
                                        <div>
                                            <div className="ranking-nombre">{clan.nombre}</div>
                                            <div className="ranking-sala">
                                                {salaInfo?.icono} {salaInfo?.nombre} · Semana actual
                                            </div>
                                        </div>
                                    </div>
                                    <div className="ranking-puntos">
                                        <div className="ranking-score">{clan.puntos}</div>
                                        <div className="ranking-label">puntos</div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </>
    );
}

export default Ranking;