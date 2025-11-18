export function hexToRgb(hex: string): { r: number, g: number, b: number } {
    if (typeof hex !== 'string' || !/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(hex)) {
        throw new Error('Error: hex must be a valid hex format.');
    }

    hex = hex.slice(1);

    if (hex.length === 3) {
        hex = hex.split('').map(ch => ch + ch).join('');
    }

    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    return { r, g, b };
}