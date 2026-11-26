document.getElementById("formPetShop").addEventListener("submit", function(event) {
    event.preventDefault();
    const dados = new FormData();
    dados.append("nome", document.getElementById("nome").value);
    dados.append("idade", document.getElementById("idade").value);
    dados.append("tipo", document.getElementById("tipo").value);
    dados.append("raça", document.getElementById("raça").value);
    dados.append("sexo", document.getElementById("sexo").value);
    dados.append("nometutor", document.getElementById("nometutor").value);
    dados.append("thumbnail", document.getElementById("thumbnail").files[0]);

    fetch('http://localhost:8080/jogos/create', {
        method: "POST",
        body: dados
    })

    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao cadastrar animal");
        }

        return response.json();
    })

    .then(data => {
        alert("animal cadastrado com sucesso!");
        document.getElementById("formPetShop").reset();
    })

    .catch(error => {
        alert("Erro ao cadastrar: " + error.message);
    });

});
