window.onload = function () {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    let historyDiv = document.getElementById("history");

    history.forEach(item => {

        let div = document.createElement("div");

        div.classList.add("history-item");

        div.innerText = item;

        historyDiv.appendChild(div);
    });
};

function calculate() {

    let input = document.getElementById("mathInput").value.trim();

    let output = document.getElementById("output");

    let steps = document.getElementById("steps");

    let historyDiv = document.getElementById("history");

    try {

        output.innerHTML = "";
        steps.innerHTML = "";

        // ECUACIONES
        if (input.includes("=") && input.includes("x")) {

            solveEquation(input);

        }

        // OPERACIONES NORMALES
        else {

            let result = math.evaluate(input);

            output.innerHTML = `
                <span class="success">
                    Result: ${result}
                </span>
            `;

            steps.innerHTML = `
                <strong>Procedure:</strong><br><br>
                ${input} = ${result}
            `;

            saveHistory(input, result);
        }

    }

    catch (error) {

        output.innerHTML = `
            <span class="error">
                Invalid Expression
            </span>
        `;
    }
}

function solveEquation(equation) {

    let output = document.getElementById("output");

    let steps = document.getElementById("steps");

    let cleaned = equation.replace(/\s/g, "");

    // Ejemplo:
    // 2x+3=7

    let parts = cleaned.split("=");

    let left = parts[0];

    let right = parseFloat(parts[1]);

    // Extraer coeficiente
    let coefMatch = left.match(/([0-9]*)x/);

    let coef = coefMatch[1] === "" ? 1 : parseFloat(coefMatch[1]);

    // Extraer constante
    let constantMatch = left.match(/[+-]\d+$/);

    let constant = constantMatch ? parseFloat(constantMatch[0]) : 0;

    // Resolver
    let step1 = `${coef}x = ${right} ${constant >= 0 ? "-" : "+"} ${Math.abs(constant)}`;

    let newRight = right - constant;

    let step2 = `x = ${newRight} / ${coef}`;

    let result = newRight / coef;

    output.innerHTML = `
        <span class="success">
            x = ${result}
        </span>
    `;

    steps.innerHTML = `
        <strong>Procedure:</strong><br><br>

        Original Equation:<br>
        ${equation}<br><br>

        Step 1:<br>
        ${step1}<br><br>

        Step 2:<br>
        ${step2}<br><br>

        Final Answer:<br>
        x = ${result}
    `;

    saveHistory(equation, `x = ${result}`);
}

function saveHistory(input, result) {

    let historyDiv = document.getElementById("history");

    let div = document.createElement("div");

    div.classList.add("history-item");

    div.innerText = `${input} → ${result}`;

    historyDiv.appendChild(div);

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.push(`${input} → ${result}`);

    localStorage.setItem("history", JSON.stringify(history));
}

function insertValue(value) {

    document.getElementById("mathInput").value += value;
}

function insertSqrt() {

    document.getElementById("mathInput").value += "sqrt()";

    let input = document.getElementById("mathInput");

    input.focus();

    input.setSelectionRange(
        input.value.length - 1,
        input.value.length - 1
    );
}

function clearInput() {

    document.getElementById("mathInput").value = "";

    document.getElementById("output").innerHTML = "";

    document.getElementById("steps").innerHTML = "";
}

function clearHistory() {

    document.getElementById("history").innerHTML = "";

    localStorage.removeItem("history");
}