import { obtener } from '../lib/liga.mjs';

const API = 'https://api.football-data.org/v4';

/** Datos de la temporada actual. El token nunca llega al navegador. */
export default async () => {
  const token = process.env.FOOTBALL_DATA_TOKEN;
  if (!token) return Response.json({ disponible: false });
  try {
    const datos = await obtener(async (ruta) => {
      const r = await fetch(API + ruta, { headers: { 'X-Auth-Token': token }, signal: AbortSignal.timeout(6000) });
      if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
      return r.json();
    });
    return Response.json(datos, {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        // Una consulta cada 12 horas como mucho, haya las visitas que haya
        'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=43200, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('liga:', error.message);
    return Response.json({ disponible: false }, {
      headers: { 'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=600' },
    });
  }
};

export const config = { path: '/api/liga' };
