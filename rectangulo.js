function calcularRectangulo() {
    const base = document.getElementById("base").value;
    const altura = document.getElementById("altura").value;
    const area = base * altura;
    const perimetro = 2 * (parseFloat(base) + parseFloat(altura));
    document.getElementById("resultado").innerText = `Área: ${area}, Perímetro: ${perimetro}`;
}
