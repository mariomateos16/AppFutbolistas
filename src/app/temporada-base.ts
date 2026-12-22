import { Equipo, Temporada } from './futbol';
import { EQUIPOS } from './equipos';

/**
 * Datos incluidos en la app. Se usan cuando no hay conexión con la función `liga`.
 * Dos jugadores por equipo: los de más goles + asistencias a 21/12/2026.
 * El segundo del Málaga (Carlos Dotor) es de octubre: no había un dato más reciente.
 */
export const TEMPORADA_BASE: Temporada = {
  id: '2026-27',
  nombre: '2026/27',
  inicio: '2026-08-15',
  fin: '2027-05-30',
  estado: 'en_curso',
  actualizado: '2026-12-21',
  equipos: EQUIPOS.slice(0, 20) as Equipo[],
  jugadores: [
    { id: 'alaves-lucas-boye', equipo: 'alaves', nombre: 'Lucas', apellido: 'Boyé', posicion: 'Delantero', nacionalidad: 'Argentina', edad: 30, goles: 8, asistencias: 1 },
    { id: 'alaves-mariano-diaz', equipo: 'alaves', nombre: 'Mariano', apellido: 'Díaz', posicion: 'Delantero', nacionalidad: 'República Dominicana', edad: 33, goles: 4, asistencias: 5 },
    { id: 'athletic-alex-berenguer', equipo: 'athletic', nombre: 'Álex', apellido: 'Berenguer', posicion: 'Delantero', nacionalidad: 'España', edad: 31, goles: 6, asistencias: 5 },
    { id: 'athletic-nico-williams', equipo: 'athletic', nombre: 'Nico', apellido: 'Williams', posicion: 'Delantero', nacionalidad: 'España', edad: 24, goles: 3, asistencias: 2 },
    { id: 'atletico-alex-baena', equipo: 'atletico', nombre: 'Álex', apellido: 'Baena', posicion: 'Centrocampista', nacionalidad: 'España', edad: 25, goles: 7, asistencias: 4 },
    { id: 'atletico-alex-grimaldo', equipo: 'atletico', nombre: 'Álex', apellido: 'Grimaldo', posicion: 'Defensa', nacionalidad: 'España', edad: 31, goles: 8, asistencias: 2 },
    { id: 'barcelona-raphinha', equipo: 'barcelona', nombre: 'Raphinha', apellido: '', posicion: 'Delantero', nacionalidad: 'Brasil', edad: 30, goles: 24, asistencias: 5 },
    { id: 'barcelona-lamine-yamal', equipo: 'barcelona', nombre: 'Lamine', apellido: 'Yamal', posicion: 'Delantero', nacionalidad: 'España', edad: 19, goles: 12, asistencias: 11 },
    { id: 'betis-isco', equipo: 'betis', nombre: 'Isco', apellido: '', posicion: 'Centrocampista', nacionalidad: 'España', edad: 34, goles: 4, asistencias: 2 },
    { id: 'betis-abde-ezzalzouli', equipo: 'betis', nombre: 'Abde', apellido: 'Ezzalzouli', posicion: 'Delantero', nacionalidad: 'Marruecos', edad: 25, goles: 5, asistencias: 0 },
    { id: 'celta-williot-swedberg', equipo: 'celta', nombre: 'Williot', apellido: 'Swedberg', posicion: 'Delantero', nacionalidad: 'Suecia', edad: 22, goles: 1, asistencias: 3 },
    { id: 'celta-ferran-jutgla', equipo: 'celta', nombre: 'Ferran', apellido: 'Jutglà', posicion: 'Delantero', nacionalidad: 'España', edad: 27, goles: 3, asistencias: 0 },
    { id: 'deportivo-pierre-emerick-aubameyang', equipo: 'deportivo', nombre: 'Pierre-Emerick', apellido: 'Aubameyang', posicion: 'Delantero', nacionalidad: 'Gabón', edad: 37, goles: 7, asistencias: 2 },
    { id: 'deportivo-mario-soriano', equipo: 'deportivo', nombre: 'Mario', apellido: 'Soriano', posicion: 'Centrocampista', nacionalidad: 'España', edad: 24, goles: 2, asistencias: 2 },
    { id: 'elche-fer-nino', equipo: 'elche', nombre: 'Fer', apellido: 'Niño', posicion: 'Delantero', nacionalidad: 'España', edad: 26, goles: 6, asistencias: 0 },
    { id: 'elche-german-valera', equipo: 'elche', nombre: 'Germán', apellido: 'Valera', posicion: 'Defensa', nacionalidad: 'España', edad: 24, goles: 2, asistencias: 1 },
    { id: 'espanyol-roberto-fernandez', equipo: 'espanyol', nombre: 'Roberto', apellido: 'Fernández', posicion: 'Delantero', nacionalidad: 'España', edad: 24, goles: 9, asistencias: 1 },
    { id: 'espanyol-javi-hernandez', equipo: 'espanyol', nombre: 'Javi', apellido: 'Hernández', posicion: 'Centrocampista', nacionalidad: 'España', edad: 22, goles: 1, asistencias: 7 },
    { id: 'getafe-martin-satriano', equipo: 'getafe', nombre: 'Martín', apellido: 'Satriano', posicion: 'Delantero', nacionalidad: 'Uruguay', edad: 25, goles: 3, asistencias: 2 },
    { id: 'getafe-enes-unal', equipo: 'getafe', nombre: 'Enes', apellido: 'Ünal', posicion: 'Delantero', nacionalidad: 'Turquía', edad: 29, goles: 3, asistencias: 1 },
    { id: 'levante-roger-brugue', equipo: 'levante', nombre: 'Roger', apellido: 'Brugué', posicion: 'Delantero', nacionalidad: 'España', edad: 30, goles: 5, asistencias: 1 },
    { id: 'levante-ivan-romero', equipo: 'levante', nombre: 'Iván', apellido: 'Romero', posicion: 'Delantero', nacionalidad: 'España', edad: 25, goles: 4, asistencias: 0 },
    { id: 'malaga-adrian-nino', equipo: 'malaga', nombre: 'Adrián', apellido: 'Niño', posicion: 'Delantero', nacionalidad: 'España', edad: 22, goles: 9, asistencias: 1 },
    { id: 'malaga-carlos-dotor', equipo: 'malaga', nombre: 'Carlos', apellido: 'Dotor', posicion: 'Centrocampista', nacionalidad: 'España', edad: 25, goles: 1, asistencias: 0 },
    { id: 'osasuna-ante-budimir', equipo: 'osasuna', nombre: 'Ante', apellido: 'Budimir', posicion: 'Delantero', nacionalidad: 'Croacia', edad: 35, goles: 10, asistencias: 0 },
    { id: 'osasuna-aimar-oroz', equipo: 'osasuna', nombre: 'Aimar', apellido: 'Oroz', posicion: 'Centrocampista', nacionalidad: 'España', edad: 25, goles: 2, asistencias: 0 },
    { id: 'racing-yassir-zabiri', equipo: 'racing', nombre: 'Yassir', apellido: 'Zabiri', posicion: 'Delantero', nacionalidad: 'Marruecos', edad: 21, goles: 13, asistencias: 0 },
    { id: 'racing-inigo-vicente', equipo: 'racing', nombre: 'Íñigo', apellido: 'Vicente', posicion: 'Centrocampista', nacionalidad: 'España', edad: 28, goles: 0, asistencias: 5 },
    { id: 'rayo-sergio-camello', equipo: 'rayo', nombre: 'Sergio', apellido: 'Camello', posicion: 'Delantero', nacionalidad: 'España', edad: 25, goles: 7, asistencias: 2 },
    { id: 'rayo-jorge-de-frutos', equipo: 'rayo', nombre: 'Jorge', apellido: 'de Frutos', posicion: 'Delantero', nacionalidad: 'España', edad: 29, goles: 5, asistencias: 2 },
    { id: 'real-madrid-kylian-mbappe', equipo: 'real-madrid', nombre: 'Kylian', apellido: 'Mbappé', posicion: 'Delantero', nacionalidad: 'Francia', edad: 28, goles: 17, asistencias: 4 },
    { id: 'real-madrid-arda-guler', equipo: 'real-madrid', nombre: 'Arda', apellido: 'Güler', posicion: 'Centrocampista', nacionalidad: 'Turquía', edad: 21, goles: 5, asistencias: 8 },
    { id: 'real-sociedad-mikel-oyarzabal', equipo: 'real-sociedad', nombre: 'Mikel', apellido: 'Oyarzabal', posicion: 'Delantero', nacionalidad: 'España', edad: 29, goles: 4, asistencias: 5 },
    { id: 'real-sociedad-luka-sucic', equipo: 'real-sociedad', nombre: 'Luka', apellido: 'Sučić', posicion: 'Centrocampista', nacionalidad: 'Croacia', edad: 24, goles: 6, asistencias: 0 },
    { id: 'sevilla-isaac-romero', equipo: 'sevilla', nombre: 'Isaac', apellido: 'Romero', posicion: 'Delantero', nacionalidad: 'España', edad: 26, goles: 5, asistencias: 2 },
    { id: 'sevilla-youssouf-fofana', equipo: 'sevilla', nombre: 'Youssouf', apellido: 'Fofana', posicion: 'Centrocampista', nacionalidad: 'Francia', edad: 27, goles: 3, asistencias: 3 },
    { id: 'valencia-javi-guerra', equipo: 'valencia', nombre: 'Javi', apellido: 'Guerra', posicion: 'Centrocampista', nacionalidad: 'España', edad: 23, goles: 0, asistencias: 5 },
    { id: 'valencia-arnaut-danjuma', equipo: 'valencia', nombre: 'Arnaut', apellido: 'Danjuma', posicion: 'Delantero', nacionalidad: 'Países Bajos', edad: 29, goles: 3, asistencias: 1 },
    { id: 'villarreal-georges-mikautadze', equipo: 'villarreal', nombre: 'Georges', apellido: 'Mikautadze', posicion: 'Delantero', nacionalidad: 'Georgia', edad: 26, goles: 8, asistencias: 1 },
    { id: 'villarreal-alberto-moleiro', equipo: 'villarreal', nombre: 'Alberto', apellido: 'Moleiro', posicion: 'Centrocampista', nacionalidad: 'España', edad: 23, goles: 2, asistencias: 7 },
  ],
};
