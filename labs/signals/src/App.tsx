import { useSignals } from "@preact/signals-react/runtime";
import { crearPresupuesto } from "./presupuesto";

// ahora mismo está diseñado solo para el laboratorio del signal de presupuesto desde src/presupuesto.ts
const presupuesto = crearPresupuesto(100);

export default function App() {
  useSignals();

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>NEXO · Laboratorio de Signals</h1>
      <p>Presupuesto límite: 100 créditos</p>
      <p>
        <strong>Disponible: {presupuesto.disponible.value} créditos</strong>
      </p>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button type="button" onClick={() => presupuesto.añadir(25)}>
          Reclutar (+25)
        </button>
        <button type="button" onClick={() => presupuesto.añadir(30)}>
          Reclutar (+30)
        </button>
      </div>

      <h2>Costes reclutados ({presupuesto.costes.value.length})</h2>
      <ul>
        {presupuesto.costes.value.map((coste, indice) => (
          <li key={indice}>
            Héroe #{indice + 1}: {coste} créditos{" "}
            <button type="button" onClick={() => presupuesto.retirar(indice)}>
              Retirar
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}