function calcularEsfera() {
    const radio = document.getElementById("radio").value;
    const area = 4 * Math.PI * Math.pow(radio, 2);
    document.getElementById("resultado").innerText = `Área: ${area}`;
}
