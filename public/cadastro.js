const form = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagemSucesso");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  mensagem.textContent = "Dados alterados com sucesso.";
});