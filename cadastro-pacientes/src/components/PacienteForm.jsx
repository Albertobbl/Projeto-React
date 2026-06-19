import React from "react";

class PacienteForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      nome: "",
      idade: "",
      cidade: "",
      sexo: "",
      atendimento: "",
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    alert(
      `Paciente: ${this.state.nome}

Idade: ${this.state.idade} anos

Cidade: ${this.state.cidade}

Sexo: ${this.state.sexo}

Tipo de Atendimento: ${this.state.atendimento}`
    );
  };

  render() {
    return (
      <div className="card">
    <h2>Cadastro de Pacientes</h2>

    <form onSubmit={this.handleSubmit}>
          <div className="campo">
            <label>Nome do Paciente</label>

            <input
              type="text"
              name="nome"
              value={this.state.nome}
              onChange={this.handleChange}
            />
          </div>


          <div className="campo">
            <label>Idade do Paciente</label>

            <input
              type="number"
              name="idade"
              value={this.state.idade}
              onChange={this.handleChange}
            />
          </div>


          <div className="campo">
            <label>Cidade</label>
            
            <input
              type="text"
              name="cidade"
              value={this.state.cidade}
              onChange={this.handleChange}
            />
          </div>


          <div className="campo">
            <label>Sexo</label>

            <select
              name="sexo"
              value={this.state.sexo}
              onChange={this.handleChange}
            >
              <option value="">Selecione</option>
              <option value="Masculino">Masculino</option>
              <option value="Feminino">Feminino</option>
              <option value="Outro">Outro</option>
            </select>
          </div>


          <div className="campo">
            <label>Tipo de atendimento</label>
            
            <select
              name="atendimento"
              value={this.state.atendimento}
              onChange={this.handleChange}
            >
              <option value="">Selecione</option>
              <option value="Consulta">Consulta</option>
              <option value="Exame">Exame</option>
              <option value="Retorno">Retorno</option>
              <option value="Emergência">Emergência</option>
            </select>
          </div>


          <button type="submit">
            Cadastrar
          </button>
        </form>
      </div>
    );
  }
}

export default PacienteForm;