function calcularIMC() {
    let peso = parseFloat(document.getElementById("vrau2").value);
    let altura = parseFloat(document.getElementById("vrau").value);
    let results = document.getElementById("results");
    if(isNaN(peso) || isNaN(altura) || peso < 0 || altura < 0) {
        alert("porfavor inclua valores validos pois você pode virar um buraco negro")
    }
    let imc = peso / (altura * altura);
    resultado.textcontent = "seu imc é:" + imc.toFixed(2);
}