// me crea el pedazo de URL para conectar a {API} para que busque con los filtros
// de nombre y rol
export function serializarFiltros(nombre: string, rol: string): string {
  return new URLSearchParams({ nombre, rol }).toString();
}
