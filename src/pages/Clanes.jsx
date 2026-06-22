import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Clanes.css';

function Clanes() {
    const [clanes, setClanes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [busqueda, setBusqueda] = useState('');
    const [filtroTrofeo, setFiltroTrofeo] = useState('todos');

    useEffect(() => {
        api.get('/clanes')
            .then((res) => setClanes(res.data.clanes))
            .catch((err) => console.error('Error cargando clanes:', err))
            .finally(() => setCargando(false));
    }, []);

    const listaFiltrada = useMemo(() => {
        let lista = clanes.filter((c) => {
            if (filtroTrofeo === 'oro') return c.oro > 0;
            if (filtroTrofeo === 'plata') return c.plata > 0;
            if (filtroTrofeo === 'bronce') return c.bronce > 0;
            return true;
        });

        if (filtroTrofeo === 'oro') lista = [...lista].sort((a, b) => b.oro - a.oro);
        else if (filtroTrofeo === 'plata') lista = [...lista].sort((a, b) => b.plata - a.plata);
        else if (filtroTrofeo === 'bronce') lista = [...lista].sort((a, b) => b.bronce - a.bronce);
        else lista = [...lista].sort((a, b) => (a.codigo_clan || '').localeCompare(b.codigo_clan || ''));

        const q = busqueda.trim().toLowerCase();
        if (q) {
            lista = lista.filter((c) =>
                c.nombre_clan.toLowerCase().includes(q) ||
                c.tag_clan.toLowerCase().includes(q) ||
                (c.codigo_clan || '').toLowerCase().includes(q)
            );
        }

        return lista;
    }, [clanes, busqueda, filtroTrofeo]);

    const hayFiltroActivo = busqueda.trim().length > 0 || filtroTrofeo !== 'todos';

    return (
        <>
            <section className="hero hero-clanes">
                <div className="hero-content">
                    <h1>👥 CLANES REGISTRADOS</h1>
                    <p>Conoce a todos los equipos que compiten por la gloria</p>
                    <span className="clanes-count">
                        {cargando ? 'Cargando...' : `${clanes.length} clanes registrados y compitiendo`}
                    </span>
                    <div className="hero-underline"></div>
                </div>
            </section>

            <div className="clanes-search-section">
                <div className="clanes-search-wrapper">
                    <div className="clanes-search-header">
                        <h2>Encuentra tu Clan</h2>
                        <span className="search-hint">Busca por nombre, tag o ID</span>
                    </div>

                    <div className="clanes-buscar">
                        <div className="search-bar-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                className="search-bar-input"
                                placeholder="Buscar por nombre, tag o ID..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                                autoComplete="off"
                            />
                        </div>

                        <div className="clanes-filtros-wrapper">
                            <div className="filtros-label">Filtrar por medallas</div>
                            <div className="filtros-container clanes-filtros">
                                <button
                                    className={`filtro-btn ${filtroTrofeo === 'todos' ? 'active' : ''}`}
                                    onClick={() => setFiltroTrofeo('todos')}
                                >
                                    <span className="filtro-text">Todos</span>
                                </button>
                                <button
                                    className={`filtro-btn filtro-oro ${filtroTrofeo === 'oro' ? 'active' : ''}`}
                                    onClick={() => setFiltroTrofeo('oro')}
                                >
                                    <span className="filtro-text">Oro</span>
                                </button>
                                <button
                                    className={`filtro-btn filtro-plata ${filtroTrofeo === 'plata' ? 'active' : ''}`}
                                    onClick={() => setFiltroTrofeo('plata')}
                                >
                                    <span className="filtro-text">Plata</span>
                                </button>
                                <button
                                    className={`filtro-btn filtro-bronce ${filtroTrofeo === 'bronce' ? 'active' : ''}`}
                                    onClick={() => setFiltroTrofeo('bronce')}
                                >
                                    <span className="filtro-text">Bronce</span>
                                </button>
                            </div>
                        </div>

                        <div className="clanes-resultado">
                            {hayFiltroActivo
                                ? `${listaFiltrada.length} clan${listaFiltrada.length !== 1 ? 'es' : ''} encontrado${listaFiltrada.length !== 1 ? 's' : ''}`
                                : ''}
                        </div>
                    </div>
                </div>
            </div>

            <div className="clanes-section">
                <div className="clanes-container">
                    {cargando ? (
                        <div className="no-clanes">⏳ Cargando clanes...</div>
                    ) : listaFiltrada.length === 0 ? (
                        <div className="no-clanes">😕 No se encontró ningún clan con ese criterio</div>
                    ) : (
                        listaFiltrada.map((clan, i) => (
                            <div className="clan-card" key={clan.id}>
                                <div className="clan-header">
                                    <div className="clan-rank">#{hayFiltroActivo ? '—' : i + 1}</div>
                                    {clan.logo_url ? (
                                        <img
                                            src={`http://localhost:5000${clan.logo_url}`}
                                            alt={clan.nombre_clan}
                                            className="clan-logo"
                                        />
                                    ) : (
                                        <div className="clan-logo-placeholder">{clan.tag_clan?.[0] || '?'}</div>
                                    )}
                                    <div className="clan-info">
                                        <h3>{clan.nombre_clan}</h3>
                                        <p className="tag">{clan.tag_clan}</p>
                                        <p className="clan-id">ID: {clan.codigo_clan || '—'}</p>
                                    </div>
                                </div>

                                <div className="clan-trofeos-titulo">Trofeos</div>
                                <div className="clan-medals">
                                    <div className="medal-item oro">
                                        <span className="medal-icon">🥇</span>
                                        <span className="medal-count">{clan.oro}</span>
                                    </div>
                                    <div className="medal-item plata">
                                        <span className="medal-icon">🥈</span>
                                        <span className="medal-count">{clan.plata}</span>
                                    </div>
                                    <div className="medal-item bronce">
                                        <span className="medal-icon">🥉</span>
                                        <span className="medal-count">{clan.bronce}</span>
                                    </div>
                                </div>

                                <Link to={`/clanes/${clan.id}`} className="btn-ver-detalles">Ver Detalles</Link>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}

export default Clanes;