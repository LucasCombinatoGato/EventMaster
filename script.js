// Criar uma chave de modo claro e escuro
let chave = document.createElement("input"); // Tipo input
chave.type = "checkbox";
chave.id = "darkMode";
chave.style.position = "fixed";
chave.style.top = "10px";
chave.style.right = "10px"; // Chave topo a direita

document.body.appendChild(chave); // Add chave ao body

// Criando evento para chave
chave.addEventListener("change", () => {
  document.body.classList.toggle("darkMode");
});

// CADASTRO - Formulário do DOM
let form = document.createElement("form");
form.id = "formCadastro";
document.body.appendChild(form);

// Input Nome
let inputNome = document.createElement("input");
inputNome.type = "text";
inputNome.placeholder = "Digite seu nome";
inputNome.id = "nome";
form.appendChild(inputNome);

// Input email
let inputEmail = document.createElement("input");
inputEmail.type = "text";
inputEmail.placeholder = "Digite seu e-mail";
inputEmail.id = "email";
form.appendChild(inputEmail);

// Input cpf
let inputCpf = document.createElement("input");
inputCpf.type = "number";
inputCpf.placeholder = "Digite seu CPF";
inputCpf.id = "cpf";
form.appendChild(inputCpf);

// Input telefone
let inputTelefone = document.createElement("input");
inputTelefone.type = "number";
inputTelefone.placeholder = "Digite seu telefone";
inputTelefone.id = "tel";
form.appendChild(inputTelefone);

// Input idade
let inputIdade = document.createElement("input");
inputIdade.type = "number";
inputIdade.placeholder = "Digite sua idade";
inputIdade.id = "idade";
form.appendChild(inputIdade);

// Botão enviar
let btnEnviar = document.createElement("button");
btnEnviar.innerText = "Enviar";
btnEnviar.type = "submit";
form.appendChild(btnEnviar);

// Deixar um campo para avisos
let p = document.createElement("p");
p.id = "mensagem";
document.body.appendChild(p);

// Validação do formulário
document.getElementById("formCadastro").addEventListener("submit", (event) => {
  // Evitar o recarregamento da página
  event.preventDefault();
  let nome = document.getElementById("nome");
  let email = document.getElementById("email");
  let cpf = document.getElementById("cpf");
  let tel = document.getElementById("tel");
  let idade = document.getElementById("idade");
  let mensagem = document.getElementById("mensagem");

  if (
    nome.value === "" ||
    email.value === "" ||
    tel.value === "" ||
    idade.value === "" ||
    cpf.value === ""
  ) {
    mensagem.innerText = "Preencha todos os campos!";
    mensagem.style.color = "red";
  } else {
    mensagem.innerText = "Cadastro realizado com sucesso!!!";
    mensagem.style.color = "green";

    listarInformacoes();

    // Limpa os campos
    nome.value = "";
    email.value = "";
    tel.value = "";
    idade.value = "";
    cpf.value = "";
  }
});

// LISTAR AS INFORMAÇÕES
function listarInformacoes() {
  let nomeUsu = nome.value.trim();
  let emailUsu = email.value.trim();
  let cpfUsu = cpf.value.trim();
  let idadeUsu = idade.value.trim();
  let telUsu = tel.value.trim();

  let li = document.createElement("li"); // Criação de uma List Item
  li.innerHTML =
    `${nomeUsu}\n ${emailUsu}\n${cpfUsu}\n${idadeUsu}\n${telUsu}` +
    '<button onclick="removerTarefa(this)" class="btnRemove">Remover</button>';

  //Adicionar o li => ul
  let ul = document.getElementById("lista");
  ul.appendChild(li); //Adicionado o li a ul via hierarquia
  // Limpa o campo do input
  tarefa.value = "";
}

function removerTarefa(botao) {
  botao.parentElement.remove(); //Remove a terefa da lista
}