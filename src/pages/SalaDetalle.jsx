import { useParams, Link } from 'react-router-dom';
import SALAS_INFO from '../data/salasInfo';
import RankingSemanalEmbed from '../components/RankingSemanalEmbed';
import './SalaDetalle.css';

function SalaDetalle() {
    const { slug } = useParams();
    const sala = SALAS_INFO[slug];

    if (!sala) {
        return (
            <section className="hero">
                <h1>Sala no encontrada</h1>
                <p><Link to="/salas">Volver a Salas</Link></p>
            </section>
        );
    }

    return (
        <>
            <section className="sala-hero">
                <img src={sala.logo} alt={sala.nombre} className="sala-hero-img" />
                <div className="sala-hero-content">
                    <div className="sala-hero-back"><Link to="/salas">↩️ Volver a Salas</Link></div>
                    <h1 className="sala-hero-title">{sala.nombre}</h1>
                    <p className="sala-hero-desc">{sala.descripcion}</p>
                    <div className="sala-hero-badge">{sala.badge}</div>
                </div>
            </section>

            <section className="sala-features">
                <h2 className="sala-section-title">Características de {sala.nombre}</h2>
                <div className="features-grid">
                    {sala.features.map((f, i) => (
                        <div key={i} className={`feature-box ${f.danger ? 'feature-box-danger' : ''}`}>
                            <h3>{f.titulo}</h3>
                            <ul>
                                {f.items.map((item, j) => (
                                    <li key={j}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="sala-semanal-section">
                <h2 className="sala-section-title">🏆 Ranking Semanal</h2>
                <RankingSemanalEmbed salaKey={sala.rankingKey} />
            </section>
        </>
    );
}

export default SalaDetalle;