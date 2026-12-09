import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Cabecera } from "../components/Cabecera";
import { Proveedores } from "../components/Proveedores";
import styles from "./layout.module.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fuente-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fuente-space-grotesk",
});

export const metadata: Metadata = {
  title: "NEXO · Central de héroes",
  description: "Forma tu escuadrón y asígnalo a una misión.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>
        <div className={styles.contenedor}>
          <Proveedores>
            <Cabecera />
            <div className={styles.contenido}>{children}</div>
          </Proveedores>
          <footer className={styles.pie}>
            <div className={styles.pieInterior}>
              <span>NEXO · Reto 04 · Frontend Universidad de Caldas</span>
              <span>Central en línea</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
