let tarefas = [];

function adicionarTarefa() {
   let inputTarefa = document.getElementById("inputTarefa");
   let tarefa = inputTarefa.value.trim();
   const mensagem = document.getElementById("mensagem");
   
    if (tarefa == "" ) {
        let mensagemErro = "Digite uma tarefa ";
         mensagem.textContent = mensagemErro;
         mensagem.style.color = "#ef5a43ff";
    } else {
          let mensagemSucesso = "Tarefa adicionada com sucesso!";
          mensagem.textContent = mensagemSucesso;
          mensagem.style.color = "#388e1bff";
          tarefas.push(tarefa);
          renderizarTarefas();
    }
    
    inputTarefa.value = '';

}
 
function renderizarTarefas() {
   let listaTarefeas = document.getElementById("listaTarefas");
   listaTarefeas.innerHTML = ""
  
   
   for (let i = 0; i < tarefas.length; i++) {
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefas[i];

    let botaoRemover = document.createElement("button");
    botaoRemover.className = "Remover";
    botaoRemover.textContent = "Remover";
    botaoRemover.onclick = () => removerTarefa(i);

    let botaoEditar = document.createElement("button");
    botaoEditar.className = "Editar";
    botaoEditar.textContent = "Editar";
    botaoEditar.onclick = () => editarTarefa(i);


    novaTarefa.appendChild(botaoEditar);
    novaTarefa.appendChild(botaoRemover);
    listaTarefeas.appendChild(novaTarefa);
    }
}

function removerTarefa(i) {
   tarefas.splice(i, 1);
   renderizarTarefas();
   const mensagem = document.getElementById("mensagem")
   mensagem.textContent = "Tarefa removida com sucesso!";
   mensagem.style.color = "black";
}

function editarTarefa(i) {
   let tarefaEditada = prompt("Edite sua tarefa");
   if (tarefaEditada.trim() !== "") {
      tarefas [i] = tarefaEditada;
      renderizarTarefas();
      const mensagem = document.getElementById("mensagem")
      mensagem.textContent = "Tarefa editada com sucesso!";
      mensagem.style.color = "black";
   }
}

function limparLista() {
   tarefas.length = 0 ;
   renderizarTarefas();
   const mensagem = document.getElementById("mensagem")
   mensagem.textContent = "Lista limpa com sucesso! ";
   mensagem.style.color = "green";
}