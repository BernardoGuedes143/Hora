const data = new Date();
const horas = data.getHours();
const minutos = data.getMinutes();
const segundos = data.getSeconds();

let contador = horas * 3600 + minutos * 60 + segundos;

document.getElementById("botao").addEventListener("click", function (event) {
    let intervaloId = setInterval(() => {

        let data = new Date().toLocaleDateString("pt-BR", {

            year: "numeric",
            month: "long",
            day: "numeric"

        });
        const hora = new Date().toLocaleTimeString("pt-BR", {
            hour: "numeric",
            minute: "numeric",
            second: "numeric"
        })

        let dataCompleta = `${data} , ${hora}`

        let par = document.querySelector("p")
        par.innerHTML = dataCompleta

    }, 1000);


    const container = document.getElementById("container")

    if (!document.getElementById("botao2")) {
        const botao = document.createElement("button")
        botao.id = "botao2"
        botao.innerText = "Clique aqui para parar"
        container.appendChild(botao)
    }

    const corpo = document.querySelector("body")


    document.getElementById("botao2").addEventListener("click", function (event) {
        clearInterval(intervaloId)
    })
})

const container = document.getElementById("container")
const corpo = document.querySelector("body")

let intervaloContador = setInterval(() => {
    contador++
    
    if (contador == 86400) {
        clearInterval(intervaloContador)
        contador = 0
    }
}, 1000)

if (contador >= 43200 && contador<64800) {
        corpo.style.backgroundColor = "#E1D234";
        corpo.style.color = "#322E0B"
        container.style.backgroundColor = "#322E0B"
        container.style.color = "#E1D234"
    } else if (contador >= 64800) {
        corpo.style.backgroundColor = "#7E1BE2";
        corpo.style.color = "#1D0634"
        container.style.backgroundColor = "#1D0634"
        container.style.color = "#7E1BE2"
    }

console.log(contador)
