function verificarIdade() {
    var idade = parseInt(document.getElementById("idade").value);
    var resultado = document.getElementById("resultado");

    if (idade >=1 && idade <= 11) {
        resultado.textContent = "Criança";
    } else if (idade >= 12 && idade <= 17) {
        resultado.textContent = "Adolescente";
    } else if (idade > 17 && idade <= 60) {
        resultado.textContent = "Adulto";
    } else if (idade > 60) {
        resultado.textContent = "Idoso";
    }
        else {
            resultado.textContent = "Idade inválida";
        }
}
function verificarLogin() {
    let username = document.getElementById("nomezinho").value;
    let password = document.getElementById("senhazinha").value;
    let resultado = document.getElementById("result");
    if (username == "admin" && password == "1234") {
        resultado.textContent = "Login bem-sucedido!";
    } else if (username == "" || password == "") {
        resultado.textContent = "Preencha todos os campos.";
    } else if (username == "professor" && password == "senac") {
        resultado.textContent = "Bem-vindo, professor!";
    } else {
        resultado.textContent = "Usuário ou senha incorretos.";
    }
}
function calcularDesconto() {
    let valor = parseFloat(document.getElementById("valor").value);
    let vip = document.getElementById("vip").value.toLowerCase().trim();
    let cupom = document.getElementById("cupom").value.toLowerCase().trim();
    let resultado = document.getElementById("resultado");
    let erroValor = document.getElementById("errovalor");
    let erroVip = document.getElementById("errovip");

    erroValor.textContent = "";
    erroVip.textContent = "";
    errorCupom.textContent = "";
    let desconto = 0;

    if (isNaN(valor) || valor < 1) {
        erroValor.textContent = "Por favor, informe um valor válido.";
        return;
    }

    if (valor >= 500 && vip === "sim") {
        desconto += 0.20;
    } else if (vip !== "sim" && vip !== "não") {
        erroVip.textContent = "Por favor, informe se é cliente VIP (sim/não).";
        return;
    }

    if (valor >= 300 && cupom === "sim") {
        desconto += 0.10; 
    } else if (cupom !== "sim" && cupom !== "não") {
        errorCupom.textContent = "Por favor, informe se possui cupom de desconto (sim/não).";
        return;
    }

    let valorDesconto = valor * desconto;
    let valorFinal = valor - valorDesconto;

    resultado.textContent = "Valor com desconto: R$ " + valorFinal.toFixed(2);
}

function avaliarAluno() {
    let nota = parseFloat(document.getElementById("nota").value);
    let frequencia = parseFloat(document.getElementById("frequencia").value);
    let resultado = document.getElementById("resultado55");
    let erroNota = document.getElementById("erroNota");
    let erroFrequencia = document.getElementById("erroFrequencia");

    erroNota.textContent = "";
    erroFrequencia.textContent = "";
    resultado.textContent = "";

    if (isNaN(nota) || nota < 0 || nota > 100) {
        erroNota.textContent = "A nota deve ser entre 0 e 100.";
        return; 
    }

    if (isNaN(frequencia) || frequencia < 0 || frequencia > 100) {
        erroFrequencia.textContent = "A frequência deve ser entre 0 e 100.";
        return; 
    }

    if (nota >= 60 && frequencia >= 75) {
        resultado.textContent = "Aprovado";
        resultado.style.color = "green";
    } else if (nota < 60 && frequencia >= 75) {
        resultado.textContent = "Reprovado por nota";
        resultado.style.color = "red";
    } else if (nota >= 60 && frequencia < 75) {
        resultado.textContent = "Reprovado por frequência";
        resultado.style.color = "red";
    } else {
        resultado.textContent = "Reprovado por nota e frequência";
        resultado.style.color = "red";
    }
}