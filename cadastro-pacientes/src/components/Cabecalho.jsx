import React from "react";

class Cabecalho extends React.Component {
  render() {
    return (
      <header className="cabecalho">
        <h1>{this.props.nome}</h1>
        <p>Campanha de Prevenção à Saúde</p>
      </header>
    );
  }
}

export default Cabecalho;