function parseCSV(text) {
    const lines = text.split('\n');
    const result = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const values = [];
        let current = '';
        let inQuotes = false;
        for (let c = 0; c < line.length; c++) {
            if (line[c] === '"') {
                inQuotes = !inQuotes;
            } else if (line[c] === ',' && !inQuotes) {
                values.push(current.trim());
                current = '';
            } else {
                current += line[c];
            }
        }
        values.push(current.trim());
        if (values.length > 1) result.push(values);
    }
    return result;
}

export async function fetchSheetData(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    return parseCSV(text);
}