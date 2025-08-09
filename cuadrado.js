function calcularCuadrado() {
    const lado = document.getElementById("lado").value;
    const area = lado * lado;
    const perimetro = 4 * lado;
    document.getElementById("resultado").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}
