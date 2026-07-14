// Mensagem ao clicar no botão buscar

const botaoBuscar = document.querySelector(".busca button");

botaoBuscar.addEventListener("click", function(){

    const local = document.querySelector(".busca input").value;

    if(local === ""){
        alert("Digite uma localização para buscar uma garagem!");
    } else {
        alert("Buscando garagens em: " + local);
    }

});



// Botões de detalhes

const botoesDetalhes = document.querySelectorAll(".card button");


botoesDetalhes.forEach(function(botao){

    botao.addEventListener("click", function(){

        alert("Em breve: página com detalhes da garagem!");

    });

});



// Efeito de favorito

const cards = document.querySelectorAll(".card");


cards.forEach(function(card){

    const favorito = document.createElement("span");

    favorito.innerHTML = "♡";

    favorito.style.fontSize = "30px";
    favorito.style.cursor = "pointer";
    favorito.style.float = "right";
    favorito.style.margin = "10px";


    card.insertBefore(favorito, card.firstChild);



    favorito.addEventListener("click", function(){

        if(favorito.innerHTML === "♡"){
            favorito.innerHTML = "❤️";
        } else {
            favorito.innerHTML = "♡";
        }

    });

});



// Mensagem de boas-vindas

window.onload = function(){

    console.log("Bem-vindo ao GarageBnB!");

};