import { useState, useEffect } from 'react';
import { fetchSheetData } from '../utils/sheets';
import { SALAS_RANKING, parseSalaRanking } from '../data/salasRanking';

function RankingSemanalEmbed({ salaKey }) {
    const sala = SALAS_RANKING.find((s) => s.key === salaKey);
    const [items, setItems] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        if (!sala) return;
        setCargando(true);
        setError(false);
        fetchSheetData(sala.url)
            .then((data) => setItems(parseSalaRanking(sala, data)))
            .catch((err) => {
                console.error('Error cargando ranking semanal:', err);
                setError(true);
            })
            .finally(() => setCargando(false));
    }, [salaKey]);

    if (!sala) return null;
    if (cargando) return <div className="sp-empty">⏳ Cargando ranking...</div>;
    if (error) return <div className="sp-empty">No se pudo cargar el ranking</div>;
    if (items.length === 0) return <div className="sp-empty">Sin datos para esta sala esta semana</div>;

    const medallas = ['🥇', '🥈', '🥉'];

    return (
        <div className="sp-list">
            {items.map((clan, i) => {
                const pos = i + 1;
                const topCl = pos <= 3 ? `sp-top${pos}` : '';
                return (
                    <div className={`sp-row ${topCl}`} key={i}>
                        <div className="sp-pos">{medallas[i] || pos}</div>
                        <div className="sp-name">{clan.nombre}</div>
                        <div className="sp-pts">{clan.puntos} <em>pts</em></div>
                    </div>
                );
            })}
        </div>
    );
}

export default RankingSemanalEmbed;