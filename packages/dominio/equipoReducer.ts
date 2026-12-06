export type Accion =
  | { tipo: "añadir"; id: number }
  | { tipo: "retirar"; id: number }
  | { tipo: "vaciar" };

export function equipoReducer(estado: number[], accion: Accion): number[] {
  switch (accion.tipo) {
    // si está completo el equipo o es repetido no hace nada
    case "añadir":
      if (estado.length >= 4 || estado.includes(accion.id)) {
        return estado;
      }
    // si no añade al integrante
      return [...estado, accion.id];
    
    // devuelve una lista con los integrantes anteriores menos el que coincida con el que quiero eliminar
    case "retirar":
      return estado.filter((id) => id !== accion.id);
    
    // devuelve list avacia
    case "vaciar":
      return [];
    
    // por si meten un valor no determinado
    default:
      return estado;
  }
}