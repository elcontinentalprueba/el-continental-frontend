import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Salas.css';

function getCurrentMexicoTime() {
    const now = new Date();
    return new Date(now.toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
}

function isWeekday() {
    const dayOfWeek = getCurrentMexicoTime().getDay();
    return dayOfWeek >= 1 && dayOfWeek <= 5;
}

function parseHora(horaStr) {
    const [h, m] = horaStr.split(':').map(Number);
    return h * 60 + m;
}

function getCurrentMinutes() {
    const now = getCurrentMexicoTime();
    return now.getHours() * 60 + now.getMinutes();
}

function getMinutesUntilNextSala(horaStr) {
    const salaMinutos = parseHora(horaStr);
    const ahora = getCurrentMinutes();
    if (ahora >= salaMinutos) {
        return (1440 - ahora) + salaMinutos;
    }
    return salaMinutos - ahora;
}

function calcularEstadoSala(horaStr) {
    if (!isWeekday()) {
        return { statusClass: 'status-normal', countdownText: '⏱️ Sin salas en fin de semana' };
    }
    const minutosRestantes = getMinutesUntilNextSala(horaStr);
    if (minutosRestantes === 0) {
        return { statusClass: 'status-active', countdownText: '🔴 ¡SALA EN VIVO AHORA!' };
    }
    if (minutosRestantes <= 15) {
        const hrs = Math.floor(minutosRestantes / 60);
        const mins = minutosRestantes % 60;
        return {
            statusClass: 'status-warning',
            countdownText: hrs > 0 ? `⏰ Faltan ${hrs}h ${mins}m` : `⏰ Faltan ${mins}m`,
        };
    }
    const hrs = Math.floor(minutosRestantes / 60);
    const mins = minutosRestantes % 60;
    return { statusClass: 'status-normal', countdownText: `Próxima sala en ${hrs}h ${mins}m` };
}

function useSalaTimer(horaStr) {
    const [estado, setEstado] = useState(() => calcularEstadoSala(horaStr));

    useEffect(() => {
        const actualizar = () => setEstado(calcularEstadoSala(horaStr));
        actualizar();
        const interval = setInterval(actualizar, 1000);
        return () => clearInterval(interval);
    }, [horaStr]);

    return estado;
}

const SALAS = [
    { key: 'zguerra', nombre: 'Zona de Guerra', hora: '20:00', logo: '/logos/Zona_De_Guerra.jpeg', iconoHost: '👤', labelHost: 'Host', host: 'Luz', link: '/salas/zona-de-guerra' },
    { key: 'zletal', nombre: 'Zona Letal', hora: '21:00', logo: '/logos/Zona_Letal.jpeg', iconoHost: '👤', labelHost: 'Host', host: 'Eva', link: '/salas/zona-letal' },
    {
        key: 'zxtreme', nombre: 'Zona Xtreme', hora: '21:00', logo: '/logos/Zona_Xtreme.jpeg', iconoHost: '👤', labelHost: 'Host', host: 'Tóxica', link: '/salas/zona-xtreme',
        tiktok: { url: 'https://www.tiktok.com/@toxii?is_from_webapp=1&sender_device=pc', handle: '@LaToxica' },
    },
];

const SALAS_REBIRTH = [
    { key: 'islaexterminio', nombre: 'Isla Exterminio', hora: '19:00', logo: '/logos/Isla_Exterminio.jpeg', iconoHost: '🗺️', labelHost: 'Mapa', host: 'Rebirth Island', link: '/salas/isla-exterminio' },
];

function RoomCard({ sala }) {
    const { statusClass, countdownText } = useSalaTimer(sala.hora);

    return (
        <div className="room-card">
            <div className="room-logo">
                {sala.logo ? (
                    <img src={sala.logo} alt={sala.nombre} className="logo-img" />
                ) : (
                    sala.icono
                )}
            </div>
            <div className="room-timer-section">
                <div className={`room-time ${statusClass}`}>🕐 {sala.hora}</div>
                <div className="room-countdown">{countdownText}</div>
            </div>
            <div className="room-name">{sala.nombre}</div>
            <div className="room-divider"></div>
            <div className="host-info">
                <div className="player-icon">{sala.iconoHost}</div>
                <div className="host-details">
                    <div className="host-label">{sala.labelHost}</div>
                    <div className="host-name">{sala.host}</div>
                </div>
            </div>
            {sala.tiktok && (
                <div className="sala-tiktok">
                    <span className="sala-tiktok-label">📹 Stream</span>
                    <a href={sala.tiktok.url} target="_blank" rel="noopener noreferrer" className="sala-tiktok-link">
                        {sala.tiktok.handle} ⏺️
                    </a>
                </div>
            )}
            <Link to={sala.link} className="btn-ingresar">Ingresar a la Sala</Link>
        </div>
    );
}

function Salas() {
    return (
        <>
            <section className="hero">
                <h1>🎮 SALAS DE JUEGO</h1>
                <p>Elige tu sala, entra al campo de batalla y demuestra quién manda</p>
            </section>

            <div className="salas-container">
                <div className="rooms-grid">
                    {SALAS.map((sala) => (
                        <RoomCard key={sala.key} sala={sala} />
                    ))}

                    <div className="salas-section-divider">
                        <h2>🗺️ REBIRTH ISLAND</h2>
                        <p>Nuevas arenas de combate en Rebirth Island</p>
                    </div>

                    {SALAS_REBIRTH.map((sala) => (
                        <RoomCard key={sala.key} sala={sala} />
                    ))}

                    <div className="salas-section-divider">
                        <h2>🏆 TORNEOS</h2>
                        <p>Competiciones de élite</p>
                    </div>

                    <div className="room-card room-card-especial">
                        <div className="room-logo room-logo-large">🏆</div>
                        <div className="room-time">🎮 Torneo BR</div>
                        <div className="room-name">Torneo BR</div>
                        <div className="room-divider"></div>
                        <div className="host-info">
                            <div className="player-icon">🏆</div>
                            <div className="host-details">
                                <div className="host-label">Modo</div>
                                <div className="host-name">Próximo</div>
                            </div>
                        </div>
                        <Link to="/torneo-br" className="btn-ingresar">Ver Torneo</Link>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Salas;