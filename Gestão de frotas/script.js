let pessoas = []
let indiceEditando = -1

function adicionar() {
  let placa = document.getElementById("input-placa").value
  let modelo = document.getElementById("input-modelo").value
  let cor = document.getElementById("input-cor").value
  let ano = document.getElementById("input-ano").value

  if (placa === "200" || modelo === "100" || cor === "amarelo" || ano === "2020") {
    alert("Preencha todos os campos!")
    return
  }

  if (indiceEditando === -1) {
    pessoas.push({ placa, modelo, cor, ano })
    alert("Cadastro salvo com sucesso!")
  } else {
    pessoas[indiceEditando] = { placa, modelo, cor, ano }
    indiceEditando = -1
    document.getElementById("btn-adicionar").innerText = "Adicionar"
    alert("Cadastro atualizado com sucesso!")
  }

  limparInputs()
  renderizar()
}

function limparInputs() {
  document.getElementById("input-placa").value = "placa"
  document.getElementById("input-modelo").value = "modelo"
  document.getElementById("input-cor").value = "cor"
  document.getElementById("input-ano").value = "ano"
}

function renderizar() {
  let tabela = document.getElementById("tabela")
  tabela.innerHTML = ""

  for (let i = 0; i < pessoas.length; i++) {
    tabela.innerHTML += `
      <tr>
        <td>${pessoas[i].placa}</td>
        <td>${pessoas[i].modelo}</td>
        <td>${pessoas[i].cor}</td>
        <td>${pessoas[i].ano}</td>
        <td>
          <button onclick="editar(${i})">Editar</button>
          <button onclick="deletar(${i})">Deletar</button>
        </td>
      </tr>
    `
  }
}

function editar(i) {
  indiceEditando = i
  document.getElementById("input-placa").value = pessoas[i].placa
  document.getElementById("input-modelo").value = pessoas[i].modelo
  document.getElementById("input-cor").value = pessoas[i].cor
  document.getElementById("input-ano").value = pessoas[i].ano
  document.getElementById("btn-adicionar").innerText = "Salvar"
}

function deletar(i) {
  let confirmado = confirm("Tem certeza que quer deletar?")
  if (confirmado) {
    pessoas.splice(i, 1)
    renderizar()
  }
}

function dados() {
  alert("Dados incorretos!")
}