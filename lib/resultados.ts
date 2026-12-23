/**
 * Comparaciones de antes y después.
 * Solo se agregan fotografías reales con autorización expresa de la paciente.
 * Nunca imágenes generadas con IA ni de archivo.
 */
export type Resultado = {
  id: string;
  /** slug del tratamiento en lib/tratamientos.ts */
  tratamiento: string;
  antes: string;
  despues: string;
  descripcion?: string;
};

export const resultados: Resultado[] = [];
