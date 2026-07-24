const formulario = document.getElementById("pagamentoForm");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const pagamento = {

        titular: document.getElementById("titular").value,

        cpf: document.getElementById("cpf").value,

        formaPagamento: "Cartão",

        status: "Aprovado"

    };

    localStorage.setItem("pagamento", JSON.stringify(pagamento));

    window.location.href = "sucesso.html";

});