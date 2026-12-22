/** Reduce la foto a 640 px de lado como máximo y la convierte a WebP. */
export async function reducirFoto(archivo: File): Promise<string> {
  if (!archivo.type.startsWith('image/')) { throw new Error('No es una imagen'); }
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const escala = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(img.naturalWidth * escala);
    lienzo.height = Math.round(img.naturalHeight * escala);
    lienzo.getContext('2d')!.drawImage(img, 0, 0, lienzo.width, lienzo.height);
    // Un documento de Firestore admite 1 MB; la foto se queda por debajo de 600 KB
    let foto = '';
    for (const calidad of [0.82, 0.6, 0.4]) {
      foto = lienzo.toDataURL('image/webp', calidad);
      if (foto.length < 600_000) { return foto; }
    }
    lienzo.width = lienzo.height = 0;
    throw new Error('La foto pesa demasiado');
  } finally {
    URL.revokeObjectURL(url);
  }
}
