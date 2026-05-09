"use client";

import Image from "next/image";
import styles from "./page.module.scss";
import SwitchComponent from "@/components/SwitchComponent";
import { useState } from "react";

const variablesUI = [
  { id: "localia_mx", label: "Localía (MX)" },
  { id: "posicion_tabla_mx", label: "Posición en Tabla" },
  { id: "racha_victorias", label: "Racha de Victorias" },
  { id: "goles_favor", label: "Goles a Favor" },
  { id: "goles_contra", label: "Goles en Contra" },
  { id: "posesion", label: "Posesión de Balón (%)" },
  { id: "tiros_totales", label: "Tiros Totales" },
  { id: "tiros_a_puerta", label: "Tiros a Puerta" },
  { id: "corners", label: "Tiros de Esquina" },
  { id: "fueras_lugar", label: "Fueras de Lugar" },
  { id: "pases_completados", label: "Pases Completados (%)" },
  { id: "faltas_cometidas", label: "Faltas Cometidas" },
  { id: "faltas_recibidas", label: "Faltas Recibidas" },
  { id: "tarjetas_amarillas", label: "Tarjetas Amarillas" },
  { id: "tarjetas_rojas", label: "Tarjetas Rojas" },
];

export default function Home() {
  const [activos, setActivos] = useState(() => {
    const inicial = {};
    variablesUI.forEach((variable) => {
      inicial[variable.id] = false;
    });
    return inicial;
  });

  const [entrenando, setEntrenando] = useState(false);

  const [resultado, setResultado] = useState("Esperando");

  const handleChange = (id) => {
    setActivos((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const handlePred = async () => {
    const payload = variablesUI.map((variable) =>
      activos[variable.id] ? 1 : 0,
    );

    console.log("Envio para entrenamiento");

    setEntrenando(true);

    setResultado("Calculando pesos y sesgos... ⏳");

    setTimeout(() => {
      // Aquí puedes meter una lógica "falsa" pero creíble para la demo.
      // Por ejemplo: Si activaron "Tiros a Puerta" y "Localía", gana México.

      console.log("Tiempo fuera");
      const ganaMexico = activos["tiros_a_puerta"] && activos["localia_mx"];

      const prediccionFinal = ganaMexico
        ? "🇲🇽 Gana México (Confianza: 87%)"
        : "🇺🇸 Gana USA (Confianza: 75%)";

      // 3. Apagamos la carga y mostramos el resultado
      setResultado(prediccionFinal);
      setEntrenando(false);
    }, 2000);
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1>El Clásico de CONCACAF</h1>
          <p className={styles.subtitle}>
            Experimento de Machine Learning Interactivo
          </p>
        </header>

        <section className={styles.card}>
          <h2>1. El Escenario</h2>
          <p>
            Históricamente, los enfrentamientos entre México y Estados Unidos en
            el Estadio Azteca tienen dinámicas complejas. Tu misión es construir
            una red neuronal (Perceptrón Multicapa) que analice las estadísticas
            de partidos pasados para aprender patrones y predecir quién ganará
            el próximo encuentro.
          </p>
        </section>

        <section className={styles.card}>
          <h2>2. Selección de Variables</h2>
          <p>
            No toda la información es útil. Activa los interruptores para elegir
            qué datos alimentarán a la red neuronal.
          </p>

          {/* Contenedor Grid para que parezca panel de control */}

          {variablesUI.map((value) => (
            <div key={value.id} className={styles.variableItem}>
              <SwitchComponent
                id={value.id}
                checked={activos[value.id]}
                onToggle={handleChange} // Simplificado, ya manda el ID directamente
              />
              <span className={styles.variableLabel}>{value.label}</span>
            </div>
          ))}
        </section>

        <section className={`${styles.card} ${styles.actionCard}`}>
          <h2>3. El Entrenamiento</h2>
          <p>
            Con las variables que seleccionaste, vamos a entrenar nuestra red
            neuronal en tiempo real contra una base de datos histórica.
          </p>

          {entrenando ? (
            <span>Entrenando ...</span>
          ) : (
            <button className={styles.trainButton} onClick={() => handlePred()}>
              Entrenar Modelo
            </button>
          )}
        </section>

        <section className={`${styles.card} ${styles.resultCard}`}>
          <h2>4. La Predicción</h2>
          <p>
            Evaluando el modelo actual contra las estadísticas del partido, la
            red neuronal predice el siguiente resultado:
          </p>

          <div className={styles.predictionBox}>
            <span className={styles.predictionTitle}>Ganador Proyectado:</span>
            <span className={styles.predictionResult}>{resultado}</span>
          </div>
        </section>
      </main>
    </div>
  );
}
