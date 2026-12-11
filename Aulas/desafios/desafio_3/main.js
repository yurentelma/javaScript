const botao = document.getElementById(`btn`)
function contar(){
    let inicio = parseInt(document.getElementById(`inicio`).value)
    let fim = parseInt(document.getElementById(`fim`).value)
    let passo = parseInt(document.getElementById(`passo`).value)
    let div = document.getElementById(`div`)
        if(fim.length === "" || passo.length === ""  ){
            alert("Por favor preencha todos os espaços e tente novamente.")
        }else{
            if(fim === 0 || passo === 0){
                alert(`Por favor verifique os numeros inseridos.`)
            }else{
            let paragrafo1 = document.createElement(`p`)
            let paragrafo2 = document.createElement(`p`)
            paragrafo1.textContent = "Contando"
            div.appendChild(paragrafo1)
            if(inicio === ``){
                inicio = 0;
            }
            for(let i = inicio; i <= fim; i +=passo){
                let span = document.createElement(`span`)
                span.textContent = i + "🍋 "
                paragrafo2.appendChild(span)
                div.appendChild(paragrafo2)
        }
        let span = document.createElement(`span`)
        span.textContent = "🏁"
        paragrafo2.appendChild(span)

    }
    }
}
botao.addEventListener(`click`,contar)