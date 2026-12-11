
const formulario = document.querySelector("#formContato");
const listaContatos = document.querySelector("#listaContatos");
const mensagemVazia = document.querySelector("#mensagemVazia");

const contatos = [];

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const numero = document.querySelector("#numero").value.trim();


    if (!/^[A-Za-zÀ-ÿ\s]+$/.test(nome)) {
        alert("Digite um nome válido.");
        return;
    }


    if (!/^\d{10,11}$/.test(numero)) {
        alert("Digite um telefone válido, usando apenas números (10 a 11 dígitos).");
        return;
    }

  
    const contato = {
        nome: nome,
        numero: numero
    };

    contatos.push(contato);

    mostrarContatos();

    formulario.reset();

});

function mostrarContatos() {

    listaContatos.innerHTML = "";

    if (contatos.length === 0) {
        mensagemVazia.style.display = "block";
        return;
    }

    mensagemVazia.style.display = "none";

    contatos.forEach(function(contato) {

        const coluna = document.createElement("div");
        coluna.classList.add("col-12", "col-sm-6", "col-md-4");

        const card = document.createElement("div");
        card.classList.add("card-contato");

        const titulo = document.createElement("h3");
        titulo.textContent = contato.nome;

        const telefone = document.createElement("p");
        telefone.textContent = "Telefone: " + contato.numero;

        card.appendChild(titulo);
        card.appendChild(telefone);

        coluna.appendChild(card);

        listaContatos.appendChild(coluna);

    });

}
