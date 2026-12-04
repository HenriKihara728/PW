const campoTarefa = document.getElementById("tarefa");
const botaoEnviar = document.getElementById("enviar");
const botaoLimpar = document.getElementById("limpar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

function atualizarContador() {
    contador.textContent = lista.children.length;
}

function riscarTarefa(textoItem) {
    textoItem.classList.toggle("riscar");
}

function excluirTarefa(item) {
    item.remove();
    atualizarContador();
}

function enviarTarefa() {
    const texto = campoTarefa.value;

    if (texto === "") {
        campoTarefa.style.border = "1px solid red";
        alert("Digite uma tarefa");
    } else {
        campoTarefa.style.border = "";

        const item = document.createElement("li");
        const textoItem = document.createElement("span");
        const botaoFechar = document.createElement("button");

        textoItem.textContent = texto;
        botaoFechar.textContent = "X";

        item.classList.add("list-group-item", "tarefa-item");
        botaoFechar.classList.add("btn-fechar");

        textoItem.addEventListener("click", function() {
            riscarTarefa(textoItem);
        });

        botaoFechar.addEventListener("click", function() {
            excluirTarefa(item);
        });

        item.appendChild(textoItem);
        item.appendChild(botaoFechar);
        lista.appendChild(item);

        campoTarefa.value = "";
        atualizarContador();
    }
}

function limparTudo() {
    lista.innerHTML = "";
    atualizarContador();
}

botaoEnviar.addEventListener("click", enviarTarefa);
botaoLimpar.addEventListener("click", limparTudo);