// verifica que el frontend y la api devuelvan 200 es decir que funcione responda correctamente

async function consultarStatus(url: string): Promise<number | null> {
  try {
    const response = await fetch(url);
    return response.status;
  } catch {
    return null;
  }
}

export async function comprobarPublicacion(
  frontend: string,
  api: string
): Promise<{ lista: boolean; frontend: number | null; api: number | null }> {
  const baseFrontend = frontend.replace(/\/+$/, "");
  const baseApi = api.replace(/\/+$/, "");

  const [statusFrontend, statusApi] = await Promise.all([
    consultarStatus(`${baseFrontend}/catalogo`),
    consultarStatus(`${baseApi}/salud`),
  ]);

  return {
    lista: statusFrontend === 200 && statusApi === 200,
    frontend: statusFrontend,
    api: statusApi,
  };
}