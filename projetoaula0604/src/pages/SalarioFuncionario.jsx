import { useState } from "react";

export default function SalarioFuncionario() {
  const [salario, setSalario] = useState("");
  const [turno, setTurno] = useState("diurno");
  const [resultado, setResultado] = useState(null);

  const calcularSalario = () => {
    const salarioBase = parseFloat(salario);

    if (isNaN(salarioBase)) {
      alert("Digite um salário válido!");
      return;
    }

    let salarioFinal = salarioBase;

    // adicional noturno (20%)
    if (turno === "noturno") {
      salarioFinal = salarioBase * 1.2;
    }

    const alertaIR = salarioFinal >= 5000;

    setResultado({
      salarioFinal,
      alertaIR,
    });
  };

  return (
    <div>
      <h2>Cálculo de Salário</h2>

      <input
        type="number"
        placeholder="Salário base"
        value={salario}
        onChange={(e) => setSalario(e.target.value)}
      />

      <br /><br />

      <select value={turno} onChange={(e) => setTurno(e.target.value)}>
        <option value="diurno">Diurno</option>
        <option value="noturno">Noturno</option>
      </select>

      <br /><br />

      <button onClick={calcularSalario}>Calcular</button>

      {resultado && (
        <div style={{ marginTop: "20px" }}>
          <p>Salário Final: R$ {resultado.salarioFinal.toFixed(2)}</p>

          {resultado.alertaIR && (
            <p style={{ color: "red" }}>
              Atenção: Possível maior incidência de imposto de renda!
            </p>
          )}
        </div>
      )}
    </div>
  );
}