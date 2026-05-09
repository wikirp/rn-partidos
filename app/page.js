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

  const handleChange = (id) => {
    setActivos((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div>
          <h1>Experimenta con redes neuronales</h1>
        </div>

        <div>
          <h2>1.- El partido</h2>
          <p>
            Se enfrenta México contra Estados Unidos en el estadio azteca de la
            CDMX, pero ya sabemos que esta vez Estados Unidos ganó. Tenemos que
            construir una red neuronal que analice la información del partido y
            de los equipos y prediga quien ganaría en el proximo encuentro
          </p>
        </div>

        <div>
          <h2>2.- Las variables</h2>
          <p>
            Aquí tienes una lista de las variables que parece que intervinieron
            en el resultado del partido, elige las que consideres relevantes
          </p>
          {variablesUI.map((value, key) => (
            <div key={key}>
              <SwitchComponent
                id={value.id}
                checked={activos[value.id]}
                onToggle={(id) => {
                  handleChange(id);
                }}
              />
              <h1>{value.label}</h1>
            </div>
          ))}
        </div>

        <div>
          <h2>3.- El entrenamiento</h2>

          <p>
            Ahora con las variables que elegiste vamos a entrenar nuestra red
          </p>

          <button>Entrenar</button>
        </div>

        <div>
          <h2>4.- La predicción</h2>

          <p>
            Para verificar la precision de la red que acabas de entrenar, vamos
            a compararla con los resultados del ultimo partido
          </p>
          <br></br>
          <b>Resultado </b>
        </div>
      </main>
    </div>
  );
}
