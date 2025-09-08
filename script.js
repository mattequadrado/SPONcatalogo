const lista = document.getElementById("lista");

fetch("lugares.json")
.then(res => res.json())  //  transforma a resposta (res) em um objeto do javascript
.then(lugares => {
    lugares.forEach(lugar => {  //  cria um array lugares e o forEach vai rodar 1x para cada lugar adicionado, criando um card p/ exibir
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${lugar.imagem}" alt="${lugar.nome}">
            <h2>${lugar.nome}</h2>
            <p> Bairro: ${lugar.bairro}</p>
            <div class="descricao">
            <p> ${lugar.descricao} </p>
            <p> <h3> Metrô mais próximo: ${lugar.metro}</p></h3> 
            </div>
        `;

        card.addEventListener("click" , () => {
            const desc = card.querySelector(".descricao");
            desc.classList.toggle("aberta");  //  abre e fecha com animação
        })

        lista.appendChild(card); // insere o card do lugar dentro da div lista
    })
})
.catch(err => console.error("Erro ao caregar os lugares:", err)); // tratamento de erro caso o sw nao funcione

if("serviceWorker" in navigator){
    navigator.serviceWorker.register("service-worker.js")
}