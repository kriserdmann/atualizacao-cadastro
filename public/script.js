const form = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const resposta = await fetch("/salvar", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, email })
  });

  const resultado = await resposta.json();

  mensagem.textContent = resultado.mensagem;

  if (resposta.ok) {
    form.reset();
  }
});