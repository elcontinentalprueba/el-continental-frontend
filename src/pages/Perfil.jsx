import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Perfil.css';

const CODIGOS_PAIS = [
    { code: '+52', label: '🇲🇽 +52' },
    { code: '+1',  label: '🇺🇸 +1' },
    { code: '+57', label: '🇨🇴 +57' },
    { code: '+54', label: '🇦🇷 +54' },
    { code: '+56', label: '🇨🇱 +56' },
    { code: '+51', label: '🇵🇪 +51' },
    { code: '+58', label: '🇻🇪 +58' },
    { code: '+1809', label: '🇩🇴 +1809' },
    { code: '+502', label: '🇬🇹 +502' },
    { code: '+503', label: '🇸🇻 +503' },
    { code: '+504', label: '🇭🇳 +504' },
    { code: '+505', label: '🇳🇮 +505' },
    { code: '+506', label: '🇨🇷 +506' },
];

function parseTelefono(tel) {
    if (!tel) return { codigo: '+52', numero: '' };
    for (const c of CODIGOS_PAIS) {
        if (tel.startsWith(c.code)) {
            return { codigo: c.code, numero: tel.slice(c.code.length) };
        }
    }
    return { codigo: '+52', numero: tel };
}

function Perfil() {
    const { token, usuario } = useAuth();
    const [clan, setClan] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [editando, setEditando] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [mensajeError, setMensajeError] = useState('');
    const [logoPreview, setLogoPreview] = useState(null);

    const [form, setForm] = useState({
        nombre_clan: '', tag_clan: '',
        nombre_lider: '',
        codigoLider: '+52', telefonoLider: '',
        nombre_colider1: '',
        codigoColider: '+52', telefonoColider: '',
        logo: null,
    });

    const cargarClan = () => {
        setCargando(true);
        api.get('/mi-clan', { headers: { Authorization: `Bearer ${token}` } })
            .then((res) => {
                setClan(res.data.clan);
                if (res.data.clan) {
                    const tel = parseTelefono(res.data.clan.telefono_lider);
                    const telC = parseTelefono(res.data.clan.telefono_colider1);
                    setForm({
                        nombre_clan: res.data.clan.nombre_clan || '',
                        tag_clan: res.data.clan.tag_clan || '',
                        nombre_lider: res.data.clan.nombre_lider || '',
                        codigoLider: tel.codigo,
                        telefonoLider: tel.numero,
                        nombre_colider1: res.data.clan.nombre_colider1 || '',
                        codigoColider: telC.codigo,
                        telefonoColider: telC.numero,
                        logo: null,
                    });
                }
            })
            .catch((err) => console.error('Error cargando clan:', err))
            .finally(() => setCargando(false));
    };

    useEffect(() => { cargarClan(); }, []);

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setForm((prev) => ({ ...prev, logo: file }));
        const reader = new FileReader();
        reader.onloadend = () => setLogoPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const handleGuardar = async () => {
        setMensaje('');
        setMensajeError('');

        if (form.telefonoLider.length < 7) {
            setMensajeError('El teléfono del líder debe tener al menos 7 dígitos');
            return;
        }

        setGuardando(true);
        try {
            const fd = new FormData();
            fd.append('nombre_clan', form.nombre_clan);
            fd.append('tag_clan', form.tag_clan);
            fd.append('nombre_lider', form.nombre_lider);
            fd.append('telefono_lider', form.codigoLider + form.telefonoLider);
            fd.append('nombre_colider1', form.nombre_colider1);
            fd.append('telefono_colider1', form.codigoColider + form.telefonoColider);
            if (form.logo) fd.append('logo', form.logo);

            await api.put('/mi-clan', fd, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
            });

            setMensaje('Clan actualizado correctamente');
            setEditando(false);
            setLogoPreview(null);
            cargarClan();
        } catch (err) {
            setMensajeError(err.response?.data?.error || 'Error al guardar');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div className="perfil-container">
            <div className="perfil-header">
                <h1>Mi Perfil</h1>
                <p className="perfil-username">👤 {usuario?.nombre_usuario}</p>
            </div>

            {mensaje && <div className="perfil-mensaje ok">{mensaje}</div>}
            {mensajeError && <div className="perfil-mensaje error">{mensajeError}</div>}

            {cargando ? (
                <p className="perfil-cargando">Cargando...</p>
            ) : !clan ? (
                <div className="perfil-sin-clan">
                    <p>Aún no tienes un clan registrado.</p>
                    <a href="/registro-clan" className="btn-primary">Registrar Clan</a>
                </div>
            ) : (
                <div className="perfil-clan-card">
                    <div className="perfil-clan-header">
                        <img
                            src={logoPreview || (clan.logo_url ? `http://localhost:5000${clan.logo_url}` : '/logo.jpeg')}
                            alt={clan.nombre_clan}
                            className="perfil-clan-logo"
                        />
                        <div>
                            <h2>{clan.nombre_clan}</h2>
                            <p className="perfil-clan-tag">{clan.tag_clan}</p>
                            <p className="perfil-clan-id">ID: {clan.codigo_clan}</p>
                        </div>
                        <button
                            className="btn-editar"
                            onClick={() => { setEditando((v) => !v); setMensaje(''); setMensajeError(''); }}
                        >
                            {editando ? 'Cancelar' : '✏️ Editar'}
                        </button>
                    </div>

                    <div className="perfil-medallas">
                        <div className="perfil-medalla">🥇 <span>{clan.oro}</span></div>
                        <div className="perfil-medalla">🥈 <span>{clan.plata}</span></div>
                        <div className="perfil-medalla">🥉 <span>{clan.bronce}</span></div>
                    </div>

                    {!editando ? (
                        <div className="perfil-datos">
                            <div className="perfil-dato">
                                <span className="perfil-dato-label">Líder</span>
                                <span>{clan.nombre_lider} · {clan.telefono_lider}</span>
                            </div>
                            {clan.nombre_colider1 && (
                                <div className="perfil-dato">
                                    <span className="perfil-dato-label">Co-líder</span>
                                    <span>{clan.nombre_colider1} · {clan.telefono_colider1}</span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="perfil-form">
                            <label>Nombre del Clan *
                                <input type="text" value={form.nombre_clan} onChange={(e) => setForm((p) => ({ ...p, nombre_clan: e.target.value }))} />
                            </label>
                            <label>Tag del Clan *
                                <input type="text" value={form.tag_clan} onChange={(e) => setForm((p) => ({ ...p, tag_clan: e.target.value }))} />
                            </label>
                            <label>Nombre del Líder *
                                <input type="text" value={form.nombre_lider} onChange={(e) => setForm((p) => ({ ...p, nombre_lider: e.target.value }))} />
                            </label>
                            <label>Teléfono del Líder *
                                <div className="perfil-telefono">
                                    <select value={form.codigoLider} onChange={(e) => setForm((p) => ({ ...p, codigoLider: e.target.value }))}>
                                        {CODIGOS_PAIS.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                                    </select>
                                    <input
                                        type="tel"
                                        placeholder="Número"
                                        value={form.telefonoLider}
                                        maxLength={10}
                                        onChange={(e) => setForm((p) => ({ ...p, telefonoLider: e.target.value.replace(/\D/g, '') }))}
                                    />
                                </div>
                            </label>
                            <label>Nombre del Co-líder
                                <input type="text" value={form.nombre_colider1} onChange={(e) => setForm((p) => ({ ...p, nombre_colider1: e.target.value }))} />
                            </label>
                            <label>Teléfono del Co-líder
                                <div className="perfil-telefono">
                                    <select value={form.codigoColider} onChange={(e) => setForm((p) => ({ ...p, codigoColider: e.target.value }))}>
                                        {CODIGOS_PAIS.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                                    </select>
                                    <input
                                        type="tel"
                                        placeholder="Número"
                                        value={form.telefonoColider}
                                        maxLength={10}
                                        onChange={(e) => setForm((p) => ({ ...p, telefonoColider: e.target.value.replace(/\D/g, '') }))}
                                    />
                                </div>
                            </label>
                            <label>Logo del Clan
                                <input type="file" accept="image/*" onChange={handleLogoChange} />
                            </label>
                            <button className="btn-guardar-perfil" onClick={handleGuardar} disabled={guardando}>
                                {guardando ? 'Guardando...' : 'Guardar Cambios'}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Perfil;