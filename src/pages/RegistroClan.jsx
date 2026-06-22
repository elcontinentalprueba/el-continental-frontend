import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './RegistroClan.css';

const codigosPais = [
    { code: '+1', pais: 'EE.UU / Rep. Dominicana' },
    { code: '+51', pais: 'Perú' },
    { code: '+52', pais: 'México' },
    { code: '+54', pais: 'Argentina' },
    { code: '+56', pais: 'Chile' },
    { code: '+57', pais: 'Colombia' },
    { code: '+58', pais: 'Venezuela' },
    { code: '+502', pais: 'Guatemala' },
    { code: '+503', pais: 'El Salvador' },
    { code: '+504', pais: 'Honduras' },
    { code: '+505', pais: 'Nicaragua' },
    { code: '+506', pais: 'Costa Rica' },
    { code: '+507', pais: 'Panamá' },
    { code: '+591', pais: 'Bolivia' },
    { code: '+593', pais: 'Ecuador' },
    { code: '+595', pais: 'Paraguay' },
    { code: '+598', pais: 'Uruguay' },
];

function RegistroClan() {
    const { usuario, token } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre_clan: '',
        tag_clan: '',
        nombre_lider: '',
        codigo_pais_lider: '+1',
        numero_lider: '',
        nombre_colider1: '',
        codigo_pais_colider1: '+1',
        numero_colider1: '',
    });
    const [logo, setLogo] = useState(null);
    const [terminosAceptados, setTerminosAceptados] = useState(false);
    const [error, setError] = useState('');
    const [exito, setExito] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleTelefono = (campo) => (e) => {
        const soloNumeros = e.target.value.replace(/\D/g, '').slice(0, 10);
        setForm({ ...form, [campo]: soloNumeros });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setExito('');

        if (form.numero_lider.length < 7) {
            setError('El número de teléfono del líder no parece válido');
            return;
        }
        if (!terminosAceptados) {
            setError('Debes aceptar los términos y condiciones');
            return;
        }
        setCargando(true);

        try {
            const datos = new FormData();
            datos.append('nombre_clan', form.nombre_clan);
            datos.append('tag_clan', form.tag_clan);
            datos.append('nombre_lider', form.nombre_lider);
            datos.append('telefono_lider', `${form.codigo_pais_lider} ${form.numero_lider}`);
            datos.append('nombre_colider1', form.nombre_colider1);
            datos.append(
                'telefono_colider1',
                form.numero_colider1 ? `${form.codigo_pais_colider1} ${form.numero_colider1}` : ''
            );
            datos.append('terminos_aceptados', terminosAceptados ? 'true' : 'false');
            if (logo) datos.append('logo', logo);

            const res = await api.post('/clanes', datos, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            setExito(`¡Clan registrado! Tu código es: ${res.data.clan.codigo_clan}`);
            setTimeout(() => navigate('/clanes'), 2000);

        } catch (err) {
            setError(err.response?.data?.error || 'Error al registrar el clan');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="registro-clan-section">
            <div className="registro-clan-card">
                <h1>Registrar Clan</h1>
                <p className="auth-subtitle">Logueado como {usuario?.nombre_usuario}</p>

                <form onSubmit={handleSubmit}>
                    <label>Nombre del Clan *</label>
                    <input type="text" name="nombre_clan" value={form.nombre_clan} onChange={handleChange} required />

                    <label>Tag del Clan *</label>
                    <input type="text" name="tag_clan" value={form.tag_clan} onChange={handleChange} required />

                    <label>Nombre del Líder *</label>
                    <input type="text" name="nombre_lider" value={form.nombre_lider} onChange={handleChange} required />

                    <label>Número de Teléfono del Líder *</label>
                    <div className="telefono-grupo">
                        <select
                            value={form.codigo_pais_lider}
                            onChange={(e) => setForm({ ...form, codigo_pais_lider: e.target.value })}
                        >
                            {codigosPais.map((c) => (
                                <option key={c.code} value={c.code}>{c.code} {c.pais}</option>
                            ))}
                        </select>
                        <input
                            type="tel"
                            value={form.numero_lider}
                            onChange={handleTelefono('numero_lider')}
                            placeholder="8091234567"
                            required
                        />
                    </div>

                    <label>Nombre de Colíder</label>
                    <input type="text" name="nombre_colider1" value={form.nombre_colider1} onChange={handleChange} />

                    <label>Número de Teléfono del Colíder</label>
                    <div className="telefono-grupo">
                        <select
                            value={form.codigo_pais_colider1}
                            onChange={(e) => setForm({ ...form, codigo_pais_colider1: e.target.value })}
                        >
                            {codigosPais.map((c) => (
                                <option key={c.code} value={c.code}>{c.code} {c.pais}</option>
                            ))}
                        </select>
                        <input
                            type="tel"
                            value={form.numero_colider1}
                            onChange={handleTelefono('numero_colider1')}
                            placeholder="8091234567"
                        />
                    </div>

                    <label>Logo del Clan *</label>
                    <input type="file" accept="image/*" onChange={(e) => setLogo(e.target.files[0])} required />

                    <div className="terminos-checkbox">
                        <input
                            type="checkbox"
                            id="terminos"
                            checked={terminosAceptados}
                            onChange={(e) => setTerminosAceptados(e.target.checked)}
                        />
                        <label htmlFor="terminos">
                            He leído y acepto los{' '}
                            <Link to="/terminos" target="_blank" rel="noopener noreferrer">
                                Términos y Condiciones
                            </Link>{' '}
                            de El Continental en su totalidad.
                        </label>
                    </div>

                    {error && <p className="auth-error">{error}</p>}
                    {exito && <p className="registro-exito">{exito}</p>}

                    <button type="submit" className="btn-gold" disabled={cargando || !terminosAceptados}>
                        {cargando ? 'Enviando...' : 'Registrar Clan'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default RegistroClan;