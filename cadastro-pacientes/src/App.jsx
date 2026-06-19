import "./App.css";

import Cabecalho from "./components/Cabecalho";
import Relogio from "./components/Relogio";
import PacienteForm from "./components/PacienteForm";

function App() {
  return (
    <div className="container">
      <Cabecalho nome="Clínica Saúde+" />
      <Relogio />
      <PacienteForm />
    </div>
  );
}

export default App;