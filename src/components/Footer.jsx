import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer>
            <div className="footer-content">
                <div className="footer-section">
                    <h3><Link to="/admin" className="footer-link-title">El Continental</Link></h3>
                    <p>Comunidad Élite de Call of Duty Mobile</p>
                </div>
                <div className="footer-section">
                    <h3>Enlaces Rápidos</h3>
                    <ul className="footer-links">
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/clanes">Clanes</Link></li>
                        <li><Link to="/ranking">Ranking</Link></li>
                        <li><Link to="/salas">Salas</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h3>Redes Sociales</h3>
                    <div className="footer-social">
                        <a href="https://www.tiktok.com/@elcontinentalcodm" target="_blank" rel="noopener noreferrer">TikTok</a>
                        <a href="https://www.instagram.com/elcontinentalcodm" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://chat.whatsapp.com/KMFxB5W4Bw17WbG1IzZFYd" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 El Continental - Comunidad Call of Duty Mobile</p>
            </div>
        </footer>
    );
}

export default Footer;