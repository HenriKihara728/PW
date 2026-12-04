const campoTarefa = document.getElementById("tarefa");
const botaoEnviar = document.getElementById("enviar");
const botaoLimpar = document.getElementById("limpar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

let totalTarefas = 0;

function atualizarContador() {
    contador.textContent = totalTarefas;
}

function riscarTarefa(textoItem) {
    textoItem.classList.toggle("riscar");
}

function excluirTarefa(item) {
    item.remove();
    totalTarefas--;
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

        totalTarefas++;
        campoTarefa.value = "";
        atualizarContador();
    }
}

function limparTudo() {
    lista.innerHTML = "";
    totalTarefas = 0;
    atualizarContador();
}

botaoEnviar.addEventListener("click", enviarTarefa);
botaoLimpar.addEventListener("click", limparTudo);