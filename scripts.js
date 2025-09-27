let chave = "209d194f3009e8f4eb4a0a2ef8eeb42b"

function colocarNaTela(dados){    
    console.log(dados)
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C"
    document.querySelector(".texto-previsao").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%"
    document.querySelector(".img-previsao").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png"
}

async function buscarCidade(cidade) {
    const resposta = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br" +
        "&units=metric"
    );

    const dados = await resposta.json();

    if (dados.cod === "404") {
        alert("Cidade não encontrada. Verifique o nome e tente novamente.");
        return;
    }

    colocarNaTela(dados);
}



function cliqueiNoBotao(){
   let cidade = document.querySelector(".input-cidade").value

   if (cidade.trim() === '') {
    alert('Informe uma cidade!')
    return
   }

   buscarCidade(cidade)

}