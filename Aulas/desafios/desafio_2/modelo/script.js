
function verificar(){
    let data = new Date
    let ano = data.getFullYear()
    let dataNascimento = document.getElementById("anoDeNascimento").value
    let resultado = document.getElementById("resultado")
    if(dataNascimento.length == 0 || dataNascimento > ano ){
        alert("Por favor verfique os seus dados e tente novamente")
    }else{
        let sexo = document.getElementsByName("sexo")
        let idade = Number(ano) - dataNascimento
        let genero = ``
        if(sexo[0].checked){
            genero = `Homem`
            if (idade >= 0 && idade < 10) {
                // criança
            }else if (idade < 22) {
                // jovem
            } else if (idade < 50) {
                // adulto
            } else {
                // idoso
            }
        }else if(sexo[1].checked){
            genero = `Mulher`
            if (idade >= 0 && idade < 10) {
                // criança
            }else if (idade < 22) {
                // jovem
            } else if (idade < 50) {
                // adulto
            } else {
                // idoso
            }
        }
        resultado.innerHTML = `Detectamos ${genero} com ${idade} anos de idade`
    }
}
