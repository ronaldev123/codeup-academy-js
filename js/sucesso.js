const aluno = JSON.parse(localStorage.getItem("aluno"));

const pagamento = JSON.parse(localStorage.getItem("pagamento"));

document.getElementById("nomeAluno").textContent =
`Aluno: ${aluno.nome}`;

document.getElementById("status").textContent =
`Pagamento: ${pagamento.status}`;