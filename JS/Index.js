const container = document.querySelector(".container");
const botao = document.querySelector(".btn");
const contatos = {
    Novos: []
};

function mostrarContatosNovos() {
    if (!container) return;

    container.textContent = "";

    contatos.Novos.forEach((contato) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const titulo = document.createElement("h2");
        titulo.textContent = contato.nome;

        const informacaoNumero = document.createElement("p");
        informacaoNumero.textContent = `Número: ${contato.numero}`;

        card.appendChild(titulo);
        card.appendChild(informacaoNumero);
        container.appendChild(card);
    });
}

if (botao) {
    botao.addEventListener("click", () => {
        const novoNumero = prompt("Digite o número:");

        if (!novoNumero || !/^\d+$/.test(novoNumero.trim())) {
            alert("Digite apenas números.");
            return;
        }

        const nomeContato = prompt("Digite o nome do contato:");

        if (!nomeContato || !/^[A-Za-zÀ-ÿ\s]+$/.test(nomeContato.trim())) {
            alert("Digite apenas letras.");
            return;
        }

        contatos.Novos.push({
            nome: nomeContato.trim(),
            numero: novoNumero.trim()
        });
        mostrarContatosNovos();
    });
}