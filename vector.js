function capturarNumeros() {
    const numeros = [];
    for (let i = 0; i < 10; i++) {
        const numero = prompt(`Ingrese el número ${i + 1}:`);
        numeros.push(numero);
    }
    document.getElementById("resultado").innerText = `Números: ${numeros.join(", ")}`;
}
