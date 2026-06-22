import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import STREAMERS from '../data/streamers';
import { fetchTorneos } from '../utils/torneos';
import './Home.css';

function Home() {
    const [clanes, setClanes] = useState([]);
    const [cargandoClanes, setCargandoClanes] = useState(true);
    const [torneosRecientes, setTorneosRecientes] = useState([]);
    const [cargandoTorneos, setCargandoTorneos] = useState(true);

    useEffect(() => {
        api.get('/clanes')
            .then((res) => setClanes(res.data.clanes))
            .catch((err) => console.error('Error cargando clanes:', err))
            .finally(() => setCargandoClanes(false));
    }, []);

    useEffect(() => {
    fetchTorneos()
        .then((data) => setTorneosRecientes(data.slice(0, 3)))
        .catch((err) => console.error('Error cargando torneos:', err))
        .finally(() => setCargandoTorneos(false));
}, []);

    const destacados = [...clanes]
        .sort((a, b) => (b.oro + b.plata + b.bronce) - (a.oro + a.plata + a.bronce))
        .slice(0, 6);

    const glowClass = ['glow-rank-1', 'glow-rank-2', 'glow-rank-3', 'glow-rank-4', 'glow-rank-5', 'glow-rank-6'];

    return (
        <>
            {/* Hero */}
            <section className="hero-section hero-index">
                <div className="hero-background">
                    <div className="hero-glow hero-glow-1"></div>
                    <div className="hero-glow hero-glow-2"></div>
                </div>
                <div className="hero-content">
                    <img src="/logo.jpeg" alt="El Continental Logo" className="hero-logo" />
                    <h1 className="hero-title">EL CONTINENTAL</h1>
                    <p className="hero-subtitle">Comunidad Élite de Call of Duty Mobile</p>
                    <p className="hero-description">
                        Únete a la comunidad más prestigiosa donde solo los mejores guerreros demuestran su valía en el campo de batalla
                    </p>
                    <div className="hero-cta-buttons">
                        <Link to="/registro-clan" className="btn-primary">Registra Tu Clan</Link>
                        <Link to="/clanes" className="btn-secondary">Explora Clanes</Link>
                    </div>
                </div>
            </section>

            {/* Estadísticas */}
            <section className="stats-section">
                <div className="stats-content">
                    <h2 className="stats-title">Estadísticas de la Comunidad</h2>
                    <div className="stats-container">
                        <div className="stat-card">
                            <div className="stat-icon">🏆</div>
                            <div className="stat-number">{clanes.length}+</div>
                            <div className="stat-label">Clanes Registrados</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">⚔️</div>
                            <div className="stat-number">{clanes.length * 4}+</div>
                            <div className="stat-label">Jugadores Activos</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🎮</div>
                            <div className="stat-number">5+</div>
                            <div className="stat-label">Salas Diarias</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reglas */}
            <section className="reglas-section">
                <div className="reglas-content">
                    <h2 className="reglas-title">Reglas de la Comunidad</h2>
                    <p className="reglas-subtitle">Normas que mantienen El Continental como una comunidad élite y respetable</p>
                    <div className="reglas-grid">

                        <div className="regla-card">
                            <div className="regla-num">1</div>
                            <h3>RESPETO MUTUO</h3>
                            <ul>
                                <li>Queda estrictamente prohibido el uso de lenguaje ofensivo, amenazas, acoso o discriminación entre jugadores, clanes o hacia administradores.</li>
                                <li>Todo conflicto debe resolverse mediante los canales establecidos y de forma pacífica. Existe un grupo de sugerencias y quejas.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">2</div>
                            <h3>LIDERAZGO RESPONSABLE</h3>
                            <ul>
                                <li>Cada líder es responsable del comportamiento de su clan.</li>
                                <li>Se espera que los líderes fomenten el respeto, la participación y el juego limpio dentro de su equipo.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">3</div>
                            <h3>JUEGO LIMPIO</h3>
                            <ul>
                                <li>Prohibido el uso de hacks, glitches, trampas o cualquier práctica antideportiva.</li>
                                <li>La violación de esta norma implica la expulsión inmediata del torneo o baneo de la comunidad.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">4</div>
                            <h3>COMPROMISO Y PARTICIPACIÓN</h3>
                            <ul>
                                <li>Los clanes inscritos deben cumplir con los horarios y reglas establecidas.</li>
                                <li>Ausencias no justificadas pueden causar sanciones o pérdida automática de partidas.</li>
                                <li>Ser activos, puntuales y con escuadras completas, con Tag y dentro del clan de juego.</li>
                                <li>Respetar los Slots asignados. Evitar anotar y desanotar; si desanota, justificarlo con mínimo dos horas de anticipación.</li>
                                <li>Si anotas, entras. Cada líder puede ingresar un co-líder para evitar inactividad.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">5</div>
                            <h3>ADMINISTRACIÓN Y SANCIONES</h3>
                            <ul>
                                <li>El staff, moderadores y administradores serán voluntarios que ayudan a organizar y activar la comunidad.</li>
                                <li>Las sanciones van desde advertencias hasta expulsiones permanentes según la gravedad del caso.</li>
                                <li>Cada clan tiene un expediente donde se archivan las actividades realizadas y sanciones aplicadas.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">6</div>
                            <h3>MEDIOS DE COMUNICACIÓN</h3>
                            <ul>
                                <li>Se debe hacer uso adecuado del grupo oficial: sin spam, cadenas ni contenido no relacionado.</li>
                                <li>La promoción de otros grupos o servidores sin autorización está prohibida.</li>
                                <li>Apoyar a los creadores de contenido y difundir las publicaciones de las redes sociales de la comunidad.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">7</div>
                            <h3>SPONSORS</h3>
                            <ul>
                                <li>Los Sponsors apoyarán a la comunidad y sus aportaciones se destinarán al 100% para eventos y salas de entrenamiento.</li>
                                <li>Los Sponsors no obtendrán ventaja, trato preferencial ni control sobre las decisiones de la comunidad.</li>
                            </ul>
                        </div>

                        <div className="regla-card">
                            <div className="regla-num">8</div>
                            <h3>PREMIOS</h3>
                            <ul>
                                <li>Los premios se obtendrán de los sponsors y serán entregados de forma económica o por Codpoints.</li>
                                <li>El monto económico se envía por transferencia o depósito a la cuenta bancaria que el líder del clan ganador asigne.</li>
                                <li>El líder del clan es responsable de distribuir el premio a los participantes ganadores.</li>
                            </ul>
                        </div>

                    </div>
                </div>
            </section>

            {/* Clanes Destacados */}
            <section className="clanes-destacados-section">
                <div className="clanes-destacados-content">
                    <h2 className="clanes-destacados-title">Clanes con Más Oro</h2>
                    <p className="clanes-destacados-subtitle">
                        {cargandoClanes
                            ? 'Cargando clanes destacados...'
                            : `${clanes.length} clanes compitiendo — estos lideran en el medallero`}
                    </p>

                    {cargandoClanes ? (
                        <p style={{ color: 'var(--muted)' }}>Cargando clanes destacados...</p>
                    ) : destacados.length === 0 ? (
                        <p style={{ color: 'var(--muted)' }}>Aún no hay clanes activos registrados.</p>
                    ) : (
                        <div className="clanes-grid">
                            {destacados.map((clan, i) => {
                                const rank = i + 1;
                                const rankClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : '';
                                const esLider = rank === 1;
                                return (
                                    <div
                                        key={clan.id}
                                        className={`clan-card-mini ${esLider ? 'clan-card-oro-lider' : ''} ${glowClass[i] || ''}`}
                                    >
                                        {esLider && <div className="corona-oro">👑 LÍDER EN TROFEOS</div>}
                                        <div className={`clan-rank-badge ${rankClass}`}>#{rank}</div>
                                        <img
                                            src={clan.logo_url ? `http://localhost:5000${clan.logo_url}` : '/logo.jpeg'}
                                            alt={clan.nombre_clan}
                                            className="clan-logo-mini"
                                        />
                                        <div className="clan-name-mini">{clan.nombre_clan}</div>
                                        <div className="clan-tag-mini">{clan.tag_clan}</div>
                                        <div className="clan-stats">
                                            <div className="clan-stat destacado-medallero">
                                                <div className="stat-value" style={{ fontSize: '1.5em', fontWeight: 900 }}>
                                                    🏅 {clan.oro + clan.plata + clan.bronce}
                                                </div>
                                                <div className="stat-label">Medallas</div>
                                            </div>
                                            <div className="clan-stat" style={{ fontSize: '0.85em', opacity: 0.75 }}>
                                                <div className="stat-value">
                                                    🥇{clan.oro} 🥈{clan.plata} 🥉{clan.bronce}
                                                </div>
                                                <div className="stat-label">Desglose</div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    <div className="botones-container">
                        <Link to="/clanes" className="btn-secondary">Ver Todos los Clanes</Link>
                        <Link to="/ranking" className="btn-primary">Ver Ranking Completo</Link>
                    </div>
                </div>
            </section>

{/* Torneos BR */}
<section className="idx-tbr-section">
    <div className="idx-tbr-content">
        <h2 className="idx-tbr-title">Torneos Battle Royale</h2>
        <p className="idx-tbr-subtitle">Historial de competencias BR de El Continental</p>
        <div className="idx-tbr-grid">
            {cargandoTorneos ? (
                <p style={{ color: 'var(--muted)', gridColumn: '1 / -1' }}>Cargando torneos...</p>
            ) : torneosRecientes.length === 0 ? (
                <p style={{ color: 'var(--muted)', gridColumn: '1 / -1' }}>Aún no hay torneos cargados.</p>
            ) : (
                torneosRecientes.map((t, i) => {
                    const fechaTorneo = t.fecha ? new Date(t.fecha + 'T23:59:59') : null;
                    const fechaValida = fechaTorneo && !isNaN(fechaTorneo.getTime());
                    const fechaFormato = fechaValida
                        ? fechaTorneo.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
                        : '';
                    const pasado = fechaValida ? fechaTorneo < new Date() : false;
                    const estado = pasado ? 'finalizado' : 'proximo';
                    const estadoTxt = pasado ? 'FINALIZADO' : 'PRÓXIMO';
                    return (
                        <div className={`tbr-card ${pasado ? '' : 'es-proximo'}`} key={i}>
                            <img
                                className="tbr-img"
                                src={t.imagen}
                                alt="Torneo BR"
                                onError={(e) => { e.target.style.display = 'none'; }}
                            />
                            <div className="tbr-body">
                                <div className="tbr-fecha">
                                    <span>📅</span>
                                    <span>{fechaFormato}</span>
                                </div>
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
        <div className="botones-container">
            <Link to="/torneo-br" className="btn-secondary">Ver todos los torneos BR</Link>
        </div>
    </div>
</section>

            {/* CTA */}
            <section className="cta-section">
                <div className="cta-content">
                    <h2>¿Listo para la Batalla?</h2>
                    <p>Únete a la élite de jugadores profesionales y demuestra tu valía en el campo de batalla</p>
                    <div className="botones-container">
                        <Link to="/registro-clan" className="btn-primary">Registra Tu Clan</Link>
                        <Link to="/ranking" className="btn-secondary">Ver Ranking</Link>
                    </div>
                </div>
            </section>

            {/* Descargar CODM */}
            <section className="descarga-section">
                <div className="descarga-inner">
                    <div className="descarga-texto">
                        <h2>Descarga Call of Duty: Mobile</h2>
                        <p>Gratis en iOS y Android — Únete a la batalla desde cualquier dispositivo</p>
                    </div>
                    <div className="descarga-botones">
                        <a href="https://apps.apple.com/app/call-of-duty-mobile/id1287282214" target="_blank" rel="noopener noreferrer" className="descarga-btn descarga-apple">
                            <span className="descarga-btn-icon">🍎</span>
                            <span className="descarga-btn-text">
                                <small>Disponible en</small>
                                App Store
                            </span>
                        </a>
                        <a href="https://play.google.com/store/apps/details?id=com.activision.callofduty.shooter" target="_blank" rel="noopener noreferrer" className="descarga-btn descarga-google">
                            <span className="descarga-btn-icon">🤖</span>
                            <span className="descarga-btn-text">
                                <small>Disponible en</small>
                                Google Play
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Redes Sociales */}
            <section className="social-section">
                <div className="social-content">
                    <h2>Síguenos en Nuestras Redes</h2>
                    <p className="social-subtitle">Mantente al día con torneos, eventos y contenido exclusivo</p>
                    <div className="social-grid">
                        <a href="https://www.tiktok.com/@elcontinentalcodm" target="_blank" rel="noopener noreferrer" className="social-card">
                            <div className="social-icon">🎵</div>
                            <div className="social-name">TikTok</div>
                            <div className="social-handle">@elcontinental_codm</div>
                        </a>
                        <a href="https://www.instagram.com/elcontinentalcodm" target="_blank" rel="noopener noreferrer" className="social-card">
                            <div className="social-icon">📸</div>
                            <div className="social-name">Instagram</div>
                            <div className="social-handle">@elcontinental_codm</div>
                        </a>
                        <a href="https://chat.whatsapp.com/KMFxB5W4Bw17WbG1IzZFYd" target="_blank" rel="noopener noreferrer" className="social-card">
                            <div className="social-icon">💬</div>
                            <div className="social-name">WhatsApp</div>
                            <div className="social-handle">Interesado Entra aquí</div>
                        </a>
                    </div>
                </div>
            </section>

            {/* Streamers */}
            <section className="streamers-section">
                <h2>Streamers de la Comunidad</h2>
                <p className="section-subtitle">Sigue a nuestros creadores de contenido en TikTok</p>
                <div className="streamers-grid">
                    {STREAMERS.map((s, i) => (
                        <a key={i} className="streamer-card" href={s.url} target="_blank" rel="noopener noreferrer">
                            <div className="streamer-avatar-placeholder">🎮</div>
                            <div className="streamer-nombre">{s.nombre}</div>
                            <div className="streamer-handle">{s.handle}</div>
                            {s.vivo ? (
                                <div className="streamer-live-badge"><span className="streamer-live-dot"></span> EN VIVO</div>
                            ) : (
                                <div className="streamer-offline">Offline</div>
                            )}
                            <span className="streamer-ver-btn">{s.vivo ? 'Ver Stream' : 'Ver Perfil'}</span>
                        </a>
                    ))}
                </div>
            </section>
        </>
    );
}

export default Home;