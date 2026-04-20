import React, { useState } from 'react';
import './App.css';

function App() {
  const [tarea, setTarea] = useState("");
  const [listaTareas, setListaTareas] = useState([]);

  // Función para agregar tarea
  const agregarTarea = () => {
    if (tarea.trim() === "") return; // Evita agregar tareas vacías
    setListaTareas([...listaTareas, tarea]);
    setTarea(""); // Limpia el input
  };

  // Función para eliminar tarea
  const eliminarTarea = (index) => {
    const nuevaLista = listaTareas.filter((_, i) => i !== index);
    setListaTareas(nuevaLista);
  };

  return (
    <div className="contenedor-principal">
      <h1>Mis Tareas</h1>
      
      <div className="input-seccion">
        <input 
          type="text" 
          value={tarea} 
          placeholder="Escribe una tarea..." 
          onChange={(e) => setTarea(e.target.value)} 
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <ul className="lista">
        {listaTareas.map((item, index) => (
          <li key={index} className="tarea-item">
            {item}
            <button onClick={() => eliminarTarea(index)} className="btn-eliminar">
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;