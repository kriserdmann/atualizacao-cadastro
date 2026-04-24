const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const caminhoDados = path.join(__dirname, "dados.json");

app.use(express.json());
app.use(express.static("public"));

app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  fs.readFile(caminhoDados, "utf8", (erro, dados) => {
    if (erro) {
      return res.status(500).json({
        mensagem: "Erro ao ler arquivo."
      });
    }

    const lista = dados.trim() ? JSON.parse(dados) : [];

    const novoRegistro = {
      email,
      senha,
      data: new Date().toISOString()
    };

    lista.push(novoRegistro);

    fs.writeFile(caminhoDados, JSON.stringify(lista, null, 2), (erro) => {
      if (erro) {
        return res.status(500).json({
          mensagem: "Erro ao salvar."
        });
      }

      res.json({
        mensagem: "Salvo com sucesso"
      });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});