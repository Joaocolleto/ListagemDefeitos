import './App.css';
import {defeitos} from './data/defeito.js';  


import Defeitoscard from './componentes/Defeitoscard.js';  

function App() {

  
  return (
    <div className="titulo">
      <h2 className="titulo1">Lista de Defeitos</h2> 
    
    
    <div className="App">
      
      {defeitos.map(defeito => (
        <Defeitoscard key={defeito.id} defeitos={defeito} />  
      ))}
    </div> 
    </div> 
  );
}

export default App;
