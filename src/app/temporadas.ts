/** Temporadas terminadas que se pueden elegir. Los datos están en temporadas-pasadas.ts. */
export const PASADAS = [
  { id: '2025-26', nombre: '2025/26' },
  { id: '2024-25', nombre: '2024/25' },
  { id: '2023-24', nombre: '2023/24' },
  { id: '2022-23', nombre: '2022/23' },
];

/** Id de una temporada pasada, o '' si se ve la actual. */
export const pasada = (id: string | null) => PASADAS.find(t => t.id === id)?.id ?? '';
