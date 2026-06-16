import { useState } from "react";
import "./misEstilos.css";

function App() {

const [tarea, setTarea] = useState("");
const [tareas, setTareas] = useState([]);

  // Nombres simples para las funciones
const hacerClick = () => {
    if (tarea === "") return;
    
    // Agregando el nuevo elemento
    setTareas([...tareas, tarea]);
    setTarea("");
};

const quitar = (numero: number) => {
    const copia = [...tareas];
    copia.splice(numero, 1);
    setTareas(copia);
};

return (
    <div className="bloque">
        <h1>Mi lista</h1>

    <div className="caja">
        <input value={tarea} onChange={(e) => setTarea(e.target.value)} 
        placeholder="Escribe aqui..."
        />
        <button onClick={hacerClick}>Ok</button>
        </div>

        <ul>
        {tareas.map((elemento, i) => (
            <li key={i}>
            {elemento}
            <button onClick={() => quitar(i)}>Borrar</button>
            </li>
        ))}
        </ul>
    </div>
  );
}

export default App;