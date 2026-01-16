import { useState } from 'react';
import Skill from './assets/components/Skills';
import Contact from './assets/components/Contact';  

function App() {
  // Tarea: Crear el array de habilidades
  const skills = ["Javascript", "jQuery", "Vue", "Angular", "React", "Node.js"];

  // Tarea: Añadir el estado showSkills (valor inicial false)
  const [showSkills, setShowSkills] = useState(false);

 const [showContact,setShowContact]=useState(true);


 return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Perfil Profesional</h1>

      {/* Tu componente anterior */}
      <button onClick={() => setShowSkills(!showSkills)}>
        {showSkills ? 'Ocultar Habilidades' : 'Mostrar Habilidades'}
      </button>
      <Skill array={skills} show={showSkills} />

      <hr />

      {/*  Uso del componente Contact con sus props */}
      {/* Pasamos la prop adicional 'show' */}
      <Contact 
        email="vinrodmag@email.com" 
        phone="600 123 456" 
        show={showContact} 
      />
      
      {/* Botón extra para probar la parte 3 */}
      <button onClick={() => setShowContact(!showContact)}>
        {showContact ? "Ocultar Contacto" : "Mostrar Contacto"}
      </button>
    </div>
  );
}

export default App;