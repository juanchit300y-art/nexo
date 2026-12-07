export function etiquetaMision(mision?: {
  nombre?: string | null;
  presupuesto?: number | null;
}) {
  //como la funcion recibe el objeto mision le hacemos destructuring para obtener las variables internas
  const { nombre, presupuesto } = mision ?? {};
  return {
    nombre: nombre ?? "Sin misión",
    presupuesto: presupuesto ?? 100,
  };
}
