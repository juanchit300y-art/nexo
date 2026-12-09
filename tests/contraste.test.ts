import { describe, expect, it } from "vitest";
import { contraste, cumpleAA } from "../packages/estilos/contraste";

const FONDO = "#0c181a"; // --color-fondo
const SUPERFICIE = "#142426"; // --color-superficie
const TEXTO = "#eef1e8"; // --color-texto
const TEXTO_SUAVE = "#c0d0c6"; // --color-texto-suave
const TEXTO_TENUE = "#a4b5b3"; // --color-texto-tenue
const ACENTO_LIMA = "#c9ee85"; // --color-acento (tema principal)
const ACENTO_ORO = "#dfc48a"; // --color-acento (.tema-formacion)
const SOBRE_ACENTO = "#142320"; // --color-sobre-acento
const BORDE = "#304243"; // --color-borde
const BORDE_FUERTE = "#6d897a"; // --color-borde-fuerte

describe("contraste WCAG de la paleta NEXO", () => {
  it("cumple AA para texto, texto suave y texto tenue sobre superficie", () => {
    expect(cumpleAA(TEXTO, SUPERFICIE)).toBe(true);
    expect(cumpleAA(TEXTO_SUAVE, SUPERFICIE)).toBe(true);
    expect(cumpleAA(TEXTO_TENUE, SUPERFICIE)).toBe(true);
  });

  it("cumple AA para acento lima y oro sobre fondo", () => {
    expect(contraste(ACENTO_LIMA, FONDO)).toBe(13.82);
    expect(cumpleAA(ACENTO_LIMA, FONDO)).toBe(true);
    expect(cumpleAA(ACENTO_ORO, FONDO)).toBe(true);
  });

  it("cumple AA para texto sobre acento en lima y oro", () => {
    expect(cumpleAA(SOBRE_ACENTO, ACENTO_LIMA)).toBe(true);
    expect(cumpleAA(SOBRE_ACENTO, ACENTO_ORO)).toBe(true);
  });

  it("documenta que --color-borde es decorativo (1.71) y --color-borde-fuerte supera 3:1", () => {
    expect(contraste(BORDE, FONDO)).toBe(1.71);
    expect(contraste(BORDE_FUERTE, FONDO)).toBeGreaterThanOrEqual(3);
  });
});