let gradosCelsius;
let resultadoDiv = document.getElementById("resultado"); 

while (true) {
    gradosCelsius = prompt("Ingresa la temperatura en grados Celsius:");

    gradosCelsius = Number(gradosCelsius);

    if (isNaN(gradosCelsius)) {
    } else {
        break;
    }
}

const gradosFahrenheit = (gradosCelsius * 9/5) + 32;
const gradosKelvin = gradosCelsius + 273.15;

mensajeDOM = `
    <p>Temperatura en Celsius: ${gradosCelsius}°C</p>
    <p>Temperatura en Fahrenheit: ${gradosFahrenheit.toFixed(2)}°F</p>
    <p>Temperatura en Kelvin: ${gradosKelvin.toFixed(2)}K</p>
`;

resultadoDiv.innerHTML = mensajeDOM;