const formulario = document.getElementById("cadastroForm");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const aluno = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        cep: document.getElementById("cep").value
    };

    localStorage.setItem("aluno", JSON.stringify(aluno));

    alert("Cadastro realizado com sucesso!");

    window.location.href = "pagamento.html";

});