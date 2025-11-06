

const seletchumor = document.getElementById("humor");

const btnmostrar = document.getElementByid("btnmotrar");

const mensagem = document.getElementByid("mensagem");


function mostraMensagem() {

    const valor = seletchumor.Value;

    if(valor === "feliz"){
        mensagem.textContent = "Que bom meu Chuchu😁";
    }

}

btnmostrar.addEventListener("click", mostraMensagem);