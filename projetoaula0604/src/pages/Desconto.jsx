import React, { useState } from "react";

function Desconto() {
  const [valor, setValor] = useState("");
  const [resultado, setResultado] = useState(null);

  const aplicarCupom = (cupom) => {
    let desconto = 0;

    const cupomFormatado = cupom.toUpperCase();

    if (cupomFormatado === "PROMO10") {
      desconto = 10;
    } else if (cupomFormatado === "PROMO20") {
      desconto = 20;
    } else if (cupomFormatado === "VITALICIO") {
      desconto = 50;
    } else {
      desconto = 0;
    }

    const valorNum = parseFloat(valor);
    if (isNaN(valorNum)) {
      alert("Digite um valor válido!");
      return;
    }

    const valorDesconto = valorNum * (desconto / 100);
    const valorFinal = valorNum - valorDesconto;

    setResultado({
      valorOriginal: valorNum,
      desconto: desconto,
      valorFinal: valorFinal,
    });
  };

  return (
    <div>
      <h2>Aplicar Cupom de Desconto</h2>

      <input
        type="number"
        placeholder="Valor do produto"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <br /><br />

      <p>Escolha um cupom:</p>
      <button onClick={() => aplicarCupom("PROMO10")}>PROMO10 (10%)</button>
      <button onClick={() => aplicarCupom("PROMO20")}>PROMO20 (20%)</button>
      <button onClick={() => aplicarCupom("VITALICIO")}>VITALICIO (50%)</button>
      <button onClick={() => aplicarCupom("OUTRO")}>Sem desconto</button>

      {resultado && (
        <div style={{ marginTop: "20px" }}>
          <p>Valor original: R$ {resultado.valorOriginal.toFixed(2)}</p>
          <p>Desconto aplicado: {resultado.desconto}%</p>
          <p>Valor final: R$ {resultado.valorFinal.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default Desconto;