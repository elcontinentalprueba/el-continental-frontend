import { fetchSheetData } from './sheets';

const TORNEO_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRokGDiYpw_QV0WtS7dqPXdZFsBRrQWawAH5kzK9Jodgun6Cy2lNalOhRiE6XIZ69pwtJFwHWmZBRTP/pub?gid=218312983&single=true&output=csv';

function limpiarYConvertirURL(url) {
    if (!url) return '';
    url = url.replace(/^"|"$/g, '').trim();
    if (!url) return '';

    if (url.includes('drive.google.com')) {
        let match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
            return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w400`;
        }
        match = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
            return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w400`;
        }
    }

    return url;
}

function convertirFecha(fechaStr) {
    if (!fechaStr) return '';
    fechaStr = fechaStr.trim();

    let partes = fechaStr.split('/');
    if (partes.length !== 3) {
        partes = fechaStr.split('-');
    }
    if (partes.length !== 3) return '';

    const [dia, mes, anio] = partes;
    return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
}

export async function fetchTorneos() {
    const rows = await fetchSheetData(TORNEO_URL);

    const data = rows
        .filter((row) => row.length >= 8 && row[1] && row[7])
        .map((row) => ({
            timestamp: row[0] || '',
            imagen: limpiarYConvertirURL(row[1].trim()),
            tags: [row[2], row[3], row[4], row[5], row[6]]
                .map((t) => (t || '').trim())
                .filter((t) => t),
            fecha: convertirFecha(row[7].trim()),
            hora: row[8] ? row[8].trim() : '',
        }));

    data.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    return data;
}