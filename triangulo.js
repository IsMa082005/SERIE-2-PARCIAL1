function calcularTriangulo() {
    const base = document.getElementById("base").value;
    const altura = document.getElementById("altura").value;
    const area = (base * altura) / 2;
    document.getElementById("resultado").innerText = `Área: ${area}`;
}
