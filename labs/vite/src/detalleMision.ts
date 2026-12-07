export function obtenerDetalleMision(
  nombre: string,
  presupuesto: number,
): string {
  return `Operativo "${nombre}": presupuesto asignado de ${presupuesto} créditos. Requiere entre 2 y 4 héroes.`;
}
