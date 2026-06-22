export const SALAS_RANKING = [
    {
        key: 'zguerra',
        nombre: 'ZONA DE GUERRA',
        icono: '⚔️',
        tipo: 'grid',
        colNombre: 1,
        colTotal: 13,
        url: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnhpfq-UuD76QAXSAStOxKAqlsqZQmz4uRQWbV5l0GiDVGBBlBZbg0GS4_Qe8HLuHqMhja3h7G_emG/pub?gid=1475745879&single=true&output=csv',
    },
    {
        key: 'zletal',
        nombre: 'ZONA LETAL',
        icono: '💥',
        tipo: 'grid',
        colNombre: 1,
        colTotal: 12,
        url: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRshryBvdv7_fnllfpEd5TFO5-VJBOG3_q1YzTvGwdh-F8tGaPUXrJu0Fxb5LDUfbVbGvcxRw58Y3is/pub?gid=515735007&single=true&output=csv',
    },
    {
        key: 'zxtreme',
        nombre: 'ZONA XTREME',
        icono: '⚡',
        tipo: 'lugar',
        colNombre: 5,
        colPuntos: 6,
        colExcluir: 7,
        url: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSkx8mzwSI1FzjT992BhPLxwCQ2ae4557vtvpO4B95rdF1ulYLihXu1NhT977QTftq-1k0T8AvAsce6/pub?gid=1235108440&single=true&output=csv',
    },
    {
        key: 'islaexterminio',
        nombre: 'Isla Exterminio',
        icono: '🔫',
        tipo: 'grid',
        colNombre: 1,
        colTotal: 13,
        // TODO: sin confirmar todavía, esta hoja no tiene URL real conectada
        url: 'https://docs.google.com/spreadsheets/d/PLACEHOLDER_ID/pub?gid=1433759351&single=true&output=csv',
    },
];

function limpiarPrefijoSlot(nombre) {
    return (nombre || '').replace(/^.{0,2}\d{1,2}:\s*/, '').trim();
}

function parseSalaGrid(rows, colNombre, colTotal) {
    return rows
        .filter((r) => /^\d+$/.test((r[0] || '').trim()))
        .map((r) => ({
            nombre: limpiarPrefijoSlot(r[colNombre] || ''),
            puntos: parseFloat((r[colTotal] || '0').replace(/[^\d.-]/g, '')) || 0,
        }))
        .filter((e) => e.nombre)
        .sort((a, b) => b.puntos - a.puntos);
}

function parseSalaLugar(rows, colNombre, colPuntos, colExcluir) {
    return rows
        .filter((r) => {
            const equipo = (r[colNombre] || '').trim();
            const puntos = (r[colPuntos] || '').trim();
            const excluido = colExcluir != null && /x/i.test((r[colExcluir] || '').trim());
            return equipo !== '' && puntos !== '' && !isNaN(parseFloat(puntos)) && !excluido;
        })
        .map((r) => ({
            nombre: r[colNombre].trim(),
            puntos: parseFloat(r[colPuntos]) || 0,
        }))
        .sort((a, b) => b.puntos - a.puntos);
}

export function parseSalaRanking(sala, rows) {
    if (sala.tipo === 'grid') return parseSalaGrid(rows, sala.colNombre, sala.colTotal);
    if (sala.tipo === 'lugar') return parseSalaLugar(rows, sala.colNombre, sala.colPuntos, sala.colExcluir);
    return [];
}