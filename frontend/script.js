
let temperaturas = [65, 82, 75, 91, 68, 88];

// Localiza os elementos do HTML
let painel = document.getElementById("painel");
let elementoStatus = document.getElementById("status");
let botaoAtualizar = document.getElementById("botaoAtualizar");

// Função responsável por atualizar o monitoramento
function atualizarMonitoramento() {

    // Limpa os cartões anteriores
    painel.innerHTML = "";

    // Zera o contador de máquinas críticas
    let temperaturaCritica = 0;

    // Percorre as temperaturas
    for (let i = 0; i < temperaturas.length; i++) {

        let temperatura = temperaturas[i];
        let situacao = "normal";
        let classe = "normal";

        if (temperatura >= 80) {
            situacao = "CRÍTICA";
            classe = "critica";

            temperaturaCritica++;
        }

        // Cria o cartão da máquina
        let cartao = document.createElement("div");
        cartao.classList.add("maquina");
        cartao.classList.add(classe);

        // Cria o título
        let titulo = document.createElement("h3");
        titulo.textContent = `Máquina ${i + 1}`;

        // Cria o texto da temperatura
        let textoTemperatura = document.createElement("p");
        textoTemperatura.textContent = `Temperatura: ${temperatura} °C`;

        // Cria a situação da máquina
        let textoSituacao = document.createElement("strong");
        textoSituacao.textContent = situacao;

        // Coloca os elementos dentro do cartão
        cartao.appendChild(titulo);
        cartao.appendChild(textoTemperatura);
        cartao.appendChild(textoSituacao);

        // Coloca o cartão dentro do painel
        painel.appendChild(cartao);
    }

    // Atualiza a situação geral do sistema
    if (temperaturaCritica > 0) {

        elementoStatus.textContent =
            `ATENÇÃO: ${temperaturaCritica} máquinas em estado crítico!`;

        elementoStatus.classList.add("alerta");
        elementoStatus.classList.remove("normal");

    } else {

        elementoStatus.textContent =
            "Todas as máquinas estão funcionando normalmente.";

        elementoStatus.classList.add("normal");
        elementoStatus.classList.remove("alerta");
    }
}

// Executa o monitoramento ao abrir a página
atualizarMonitoramento();

// Executa novamente quando o botão for clicado
botaoAtualizar.addEventListener("click", function() {
    atualizarMonitoramento();
    console.log("Monitoramento atualizado!");
});
