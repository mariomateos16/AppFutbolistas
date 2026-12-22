import { tintaSobre } from '../futbol';
import { EQUIPOS, equipoPorNombre } from '../equipos';

describe('equipos', () => {
  it('reconoce los nombres largos de la API', () => {
    const casos: Record<string, string> = {
      'Club Atlético de Madrid': 'atletico', 'Athletic Club': 'athletic', 'Real Betis Balompié': 'betis',
      'RC Deportivo La Coruña': 'deportivo', 'Rayo Vallecano de Madrid': 'rayo', 'Deportivo Alavés': 'alaves',
      'RCD Espanyol de Barcelona': 'espanyol', 'Real Madrid CF': 'real-madrid', 'Real Racing Club': 'racing',
      'Real Sociedad de Fútbol': 'real-sociedad', 'Levante UD': 'levante', 'RC Celta de Vigo': 'celta', Barça: 'barcelona', Atleti: 'atletico',
    };
    for (const [nombre, id] of Object.entries(casos)) { expect(equipoPorNombre(nombre).id).withContext(nombre).toBe(id); }
  });
  it('elige tinta clara sobre fondos oscuros', () => {
    expect(tintaSobre('#101b2d')).toBe('#ffffff');
    expect(tintaSobre('#ffe14d')).toBe('#101b2d');
    expect(EQUIPOS.length).toBeGreaterThan(20);
  });
});
