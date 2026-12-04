// variaveis usadas em mais de uma funcao
// tipoSelecionado guarda o tipo escolhido no filtro (comeca com "todos")
// descontoCupom guarda a porcentagem do cupom (0 = sem cupom)
var tipoSelecionado = "todos";
var descontoCupom = 0;

// valores fixos da reserva: taxa de limpeza em reais e taxa de servico de 10%
var TAXA_LIMPEZA = 80;
var TAXA_SERVICO = 0.10;

// quando a pagina termina de carregar, mostra a saudacao
// e ja seleciona a hospedagem se ela veio no link
window.onload = function () {
    mostrarSaudacao();
    selecionarHospedagemPelaUrl();
};

// FUNCIONALIDADE: saudacao (pagina inicial)
// pega a hora do computador e escreve bom dia, boa tarde ou boa noite
function mostrarSaudacao() {
    var elemento = document.getElementById("saudacao");

    if (elemento == null) {
        return;
    }

    var agora = new Date();
    var hora = agora.getHours();
    var mensagem;

    if (hora >= 5 && hora < 12) {
        mensagem = "Bom dia, viajante!";
    } else if (hora >= 12 && hora < 18) {
        mensagem = "Boa tarde, viajante!";
    } else {
        mensagem = "Boa noite, viajante!";
    }

    elemento.innerHTML = mensagem;
}

// FUNCIONALIDADE: filtro por tipo (pagina hospedagens)
// guarda o tipo que foi clicado, deixa o botao marcado e chama o filtro
function filtrarTipo(tipo, botao) {
    tipoSelecionado = tipo;

    var botoes = document.getElementsByClassName("btn-filtro");
    for (var i = 0; i < botoes.length; i++) {
        botoes[i].className = "btn-filtro";
    }

    botao.className = "btn-filtro ativo";

    aplicarFiltros();
}

// FUNCIONALIDADE: busca por cidade e preco (pagina hospedagens)
// passa por todos os cards e esconde os que nao batem com o tipo, a cidade e o preco
// tambem atualiza a quantidade de hospedagens encontradas
function aplicarFiltros() {
    var textoBusca = document.getElementById("buscaCidade").value.toLowerCase();
    var precoMaximo = Number(document.getElementById("precoMaximo").value);
    var cards = document.getElementsByClassName("card");
    var visiveis = 0;

    for (var i = 0; i < cards.length; i++) {
        var tipoCard = cards[i].getAttribute("data-tipo");
        var cidadeCard = cards[i].getAttribute("data-cidade").toLowerCase();
        var precoCard = Number(cards[i].getAttribute("data-preco"));

        var tipoOk = (tipoSelecionado == "todos" || tipoSelecionado == tipoCard);
        var cidadeOk = (cidadeCard.indexOf(textoBusca) != -1);
        var precoOk = (precoMaximo == 0 || precoCard <= precoMaximo);

        if (tipoOk && cidadeOk && precoOk) {
            cards[i].style.display = "block";
            visiveis++;
        } else {
            cards[i].style.display = "none";
        }
    }

    document.getElementById("contadorResultados").innerHTML =
        visiveis + " hospedagem(ns) encontrada(s)";

    if (visiveis == 0) {
        document.getElementById("semResultados").style.display = "block";
    } else {
        document.getElementById("semResultados").style.display = "none";
    }
}

// FUNCIONALIDADE: galeria de fotos (pagina destaque)
// coloca a foto pequena que foi clicada no lugar da foto grande e troca a legenda
function trocarFoto(miniatura) {
    var fotoPrincipal = document.getElementById("fotoPrincipal");
    var legenda = document.getElementById("legendaFoto");

    fotoPrincipal.src = miniatura.src;
    legenda.innerHTML = miniatura.alt;

    var miniaturas = document.getElementsByClassName("mini");
    for (var i = 0; i < miniaturas.length; i++) {
        miniaturas[i].className = "mini";
    }
    miniatura.className = "mini selecionada";
}

// devolve o preco da diaria de cada hospedagem (usada no calculo da reserva)
function buscarPrecoDiaria(hospedagem) {
    var preco;

    switch (hospedagem) {
        case "chale": preco = 450; break;
        case "casa-serra": preco = 380; break;
        case "hotel": preco = 520; break;
        case "pousada": preco = 290; break;
        case "casa-praia": preco = 610; break;
        case "apartamento": preco = 230; break;
        case "cabana": preco = 340; break;
        case "fazenda": preco = 480; break;
        default: preco = 0;
    }

    return preco;
}

// devolve quantas pessoas cabem em cada hospedagem
function buscarCapacidade(hospedagem) {
    var capacidade;

    switch (hospedagem) {
        case "chale": capacidade = 4; break;
        case "casa-serra": capacidade = 6; break;
        case "hotel": capacidade = 2; break;
        case "pousada": capacidade = 3; break;
        case "casa-praia": capacidade = 8; break;
        case "apartamento": capacidade = 2; break;
        case "cabana": capacidade = 2; break;
        case "fazenda": capacidade = 4; break;
        default: capacidade = 0;
    }

    return capacidade;
}

// calcula quantas noites tem entre a data de entrada e a de saida
function calcularNoites() {
    var checkin = document.getElementById("checkin").value;
    var checkout = document.getElementById("checkout").value;

    if (checkin == "" || checkout == "") {
        return 0;
    }

    var dataEntrada = new Date(checkin);
    var dataSaida = new Date(checkout);

    var diferenca = dataSaida - dataEntrada;
    var noites = Math.round(diferenca / (1000 * 60 * 60 * 24));

    return noites;
}

// transforma o numero em texto no formato R$ 0,00
function formatarDinheiro(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

// FUNCIONALIDADE: calculo do valor da reserva (pagina reservar)
// faz diaria x noites, soma a taxa de servico e a limpeza, tira o desconto
// e mostra tudo no resumo do lado do formulario
function calcularReserva() {
    var hospedagem = document.getElementById("hospedagem").value;
    var precoDiaria = buscarPrecoDiaria(hospedagem);
    var noites = calcularNoites();

    if (noites < 0) {
        noites = 0;
    }

    var subtotal = precoDiaria * noites;
    var taxaServico = Math.round(subtotal * TAXA_SERVICO);
    var limpeza = 0;

    if (noites > 0) {
        limpeza = TAXA_LIMPEZA;
    }

    var desconto = Math.round(subtotal * descontoCupom / 100);
    var total = subtotal + taxaServico + limpeza - desconto;

    document.getElementById("resumoDiaria").innerHTML = formatarDinheiro(precoDiaria);
    document.getElementById("resumoNoites").innerHTML = noites;
    document.getElementById("resumoSubtotal").innerHTML = formatarDinheiro(subtotal);
    document.getElementById("resumoServico").innerHTML = formatarDinheiro(taxaServico);
    document.getElementById("resumoLimpeza").innerHTML = formatarDinheiro(limpeza);
    document.getElementById("resumoDesconto").innerHTML = "- " + formatarDinheiro(desconto);
    document.getElementById("resumoTotal").innerHTML = formatarDinheiro(total);

    var capacidade = buscarCapacidade(hospedagem);
    if (capacidade > 0) {
        document.getElementById("avisoCapacidade").innerHTML =
            "Capacidade máxima: " + capacidade + " hóspede(s)";
    } else {
        document.getElementById("avisoCapacidade").innerHTML = "";
    }

    return total;
}

// le o link (ex: reserva.html?hospedagem=chale) e ja deixa a hospedagem escolhida no select
function selecionarHospedagemPelaUrl() {
    var campo = document.getElementById("hospedagem");

    if (campo == null) {
        return;
    }

    var endereco = window.location.search;

    if (endereco.indexOf("hospedagem=") != -1) {
        campo.value = endereco.replace("?hospedagem=", "");
    }

    calcularReserva();
}

// FUNCIONALIDADE: cupom de desconto (pagina reservar)
// pede o codigo com prompt, ve se o cupom existe e recalcula o valor
function aplicarCupom() {
    var cupom = prompt("Digite o código do seu cupom de desconto:", "");

    if (cupom == null || cupom == "") {
        return;
    }

    cupom = cupom.toUpperCase();

    switch (cupom) {
        case "JORDAO10":
            descontoCupom = 10;
            break;
        case "IFSP15":
            descontoCupom = 15;
            break;
        case "PRIMEIRA20":
            descontoCupom = 20;
            break;
        default:
            descontoCupom = 0;
    }

    if (descontoCupom > 0) {
        alert("Cupom " + cupom + " aplicado! Você ganhou " + descontoCupom + "% de desconto nas diárias.");
        document.getElementById("cupomAplicado").innerHTML = "Cupom: " + cupom + " (" + descontoCupom + "%)";
    } else {
        alert("Cupom inválido. Tente novamente.");
        document.getElementById("cupomAplicado").innerHTML = "";
    }

    calcularReserva();
}

// deixa o campo vermelho quando tem erro e tira o vermelho quando esta certo
function marcarErro(idCampo, temErro) {
    var campo = document.getElementById(idCampo);

    if (temErro) {
        campo.className = "erro";
    } else {
        campo.className = "";
    }
}

// FUNCIONALIDADE: validacao do formulario de reserva (pagina reservar)
// confere todos os campos, se tiver algo errado avisa e nao envia
// se estiver tudo certo pede confirmacao e mostra a mensagem de reserva confirmada
function validarReserva() {
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var telefone = document.getElementById("telefone").value;
    var hospedagem = document.getElementById("hospedagem").value;
    var hospedes = Number(document.getElementById("hospedes").value);
    var termos = document.getElementById("termos").checked;
    var noites = calcularNoites();
    var erros = "";

    marcarErro("nome", false);
    marcarErro("email", false);
    marcarErro("telefone", false);
    marcarErro("hospedagem", false);
    marcarErro("checkin", false);
    marcarErro("checkout", false);
    marcarErro("hospedes", false);

    if (nome.length < 3) {
        erros = erros + "- Digite seu nome completo.\n";
        marcarErro("nome", true);
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        erros = erros + "- Digite um e-mail válido.\n";
        marcarErro("email", true);
    }

    if (telefone.length < 10) {
        erros = erros + "- Digite um telefone com DDD.\n";
        marcarErro("telefone", true);
    }

    if (hospedagem == "") {
        erros = erros + "- Escolha uma hospedagem.\n";
        marcarErro("hospedagem", true);
    }

    if (noites <= 0) {
        erros = erros + "- A data de check-out deve ser depois do check-in.\n";
        marcarErro("checkin", true);
        marcarErro("checkout", true);
    }

    var capacidade = buscarCapacidade(hospedagem);
    if (hospedes < 1 || (capacidade > 0 && hospedes > capacidade)) {
        erros = erros + "- Número de hóspedes inválido para esta hospedagem.\n";
        marcarErro("hospedes", true);
    }

    if (!termos) {
        erros = erros + "- Você precisa aceitar as regras da casa.\n";
    }

    if (erros != "") {
        alert("Corrija os itens abaixo:\n\n" + erros);
        return false;
    }

    var total = calcularReserva();
    var nomeHospedagem = document.getElementById("hospedagem").options[document.getElementById("hospedagem").selectedIndex].text;

    var resposta = confirm("Confirmar reserva?\n\n" +
        "Hospedagem: " + nomeHospedagem + "\n" +
        "Noites: " + noites + "\n" +
        "Total: " + formatarDinheiro(total));

    if (resposta) {
        var codigo = Math.floor(Math.random() * 90000) + 10000;

        var caixa = document.getElementById("mensagemConfirmacao");
        caixa.innerHTML = "<h3>Reserva confirmada!</h3>" +
            "<p>Obrigado, <strong>" + nome + "</strong>! Sua reserva no(a) <strong>" + nomeHospedagem +
            "</strong> foi registrada.</p>" +
            "<p>Código da reserva: <strong>HJ-" + codigo + "</strong></p>" +
            "<p>Enviamos os detalhes para <strong>" + email + "</strong>.</p>";
        caixa.style.display = "block";

        alert("Reserva realizada com sucesso! Código: HJ-" + codigo);
    }

    return false;
}

// FUNCIONALIDADE: contador de caracteres (pagina contato)
// mostra quantas letras ainda podem ser digitadas na mensagem (limite de 300)
function contarCaracteres() {
    var limite = 300;
    var texto = document.getElementById("mensagem").value;
    var restantes = limite - texto.length;
    var contador = document.getElementById("contadorCaracteres");

    contador.innerHTML = restantes + " caracteres restantes";

    if (restantes < 30) {
        contador.style.color = "#e63946";
    } else {
        contador.style.color = "";
    }
}

// FUNCIONALIDADE: validacao do formulario de contato (pagina contato)
// confere se os campos obrigatorios foram preenchidos e se o e-mail tem @
function validarContato() {
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var assunto = document.getElementById("assunto").value;
    var mensagem = document.getElementById("mensagem").value;

    if (nome == "" || email == "" || assunto == "" || mensagem == "") {
        alert("Por favor, preencha todos os campos obrigatórios (*).");
        return false;
    }

    if (email.indexOf("@") == -1) {
        alert("O e-mail digitado não é válido.");
        marcarErro("email", true);
        return false;
    }

    marcarErro("email", false);

    alert("Obrigado, " + nome + "! Sua mensagem foi enviada.\nResponderemos em até 24 horas.");

    document.getElementById("formContato").reset();
    contarCaracteres();

    return false;
}

// FUNCIONALIDADE: botao voltar ao topo (todas as paginas)
// quando a pagina desce mais de 300px o botao aparece, se voltar pra cima ele some
window.onscroll = function () {
    var botao = document.getElementById("btnTopo");

    if (document.documentElement.scrollTop > 300) {
        botao.style.display = "block";
    } else {
        botao.style.display = "none";
    }
};

// quando clica no botao, sobe a pagina ate o topo
function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
