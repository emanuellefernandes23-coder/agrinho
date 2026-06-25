function calcular() {

    let area = Number(document.getElementById("area").value);
    let consumo = Number(document.getElementById("consumo").value);

    if (area <= 0 || consumo <= 0) {
        document.getElementById("resultado").innerHTML =
        "⚠️ Preencha os valores corretamente.";
        return;
    }

    let total = area * consumo;

    document.getElementById("resultado").innerHTML =
    `💧 Consumo total estimado: ${total.toLocaleString('pt-BR')} litros de água.`;
}