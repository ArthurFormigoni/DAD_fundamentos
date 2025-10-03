import { useState } from "react";

const OptionalChallenge = () => {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [resultado, setResultado] = useState(null);

    const calcular = (operacao) => {
        const n1 = Number(num1);
        const n2 = Number(num2);

        if (operacao === "Sum") {
            setResultado(n1 + n2);
        } else if (operacao === "Mul") {
            setResultado(n1 * n2);
        } else if (operacao === "Div") {
            setResultado(n2 !== 0 ? n1 / n2 : "Erro: divisão por zero");
        } else {
            setResultado(n1 - n2);
        }
    };

    return (
        <div>
            <h1>Calculator</h1>
            <br />

            <input
                type="number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
            />
            <input
                type="number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
            />
            <br />

            <button onClick={() => calcular("Sum")}>Somar</button>
            <button onClick={() => calcular("Sub")}>Subtrair</button>
            <button onClick={() => calcular("Mul")}>Multiplicar</button>
            <button onClick={() => calcular("Div")}>Dividir</button>

            <h3>
                {resultado !== null
                    ? "Resultado: " + resultado
                    : "Faça alguma operação"}
            </h3>
        </div>
    );
};

export default OptionalChallenge;
