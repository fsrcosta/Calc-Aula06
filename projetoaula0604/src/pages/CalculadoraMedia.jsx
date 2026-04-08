import React, { useState } from "react";

function CalculadoraMedia() {
  const [trabalho, setTrabalho] = useState("");
  const [prova, setProva] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularMedia = () => {
    const notaTrabalho = parseFloat(trabalho);
    const notaProva = parseFloat(prova);

    if (isNaN(notaTrabalho) || isNaN(notaProva)) {
      alert("Digite notas válidas!");
      return;
    }

    // Cálculo da média ponderada
    const media = ((notaTrabalho * 4) + (notaProva * 6)) / 10;

    const situacao = media >= 7 ? "Aprovado" : "Reprovado";

    setResultado({
      media: media,
      situacao: situacao,
    });
  };

  return (
    <div>
      <h2>Cálculo da Média </h2>

      <input
        type="number"
        placeholder="Nota do trabalho (peso 4)"
        value={trabalho}
        onChange={(e) => setTrabalho(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Nota da prova (peso 6)"
        value={prova}
        onChange={(e) => setProva(e.target.value)}
      />

      <br /><br />

      <button onClick={calcularMedia}>Calcular Média</button>

      {resultado && (
        <div style={{ marginTop: "20px" }}>
          <p>Média: {resultado.media.toFixed(2)}</p>
          <p>Situação: {resultado.situacao}</p>
        </div>
      )}
    </div>
  );
}

export default CalculadoraMedia;