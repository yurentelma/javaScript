let btn = document.getElementById("btn")
function gerador(){
    let nome = document.getElementById("nome").value
    let profissao = document.getElementById("profissao").value
    let cor = document.getElementById("cor").value
    let foto = document.getElementById("foto").value
    let resultado = document.getElementById("resultado")
    
    if (nome == "" ||  profissao == "" || cor == "" || foto == "") {
        alert("Por favor verifique os seus dados e tente novamente!")
    }else{
        let imagem = document.createElement("img")
        resultado.innerHTML =  `<strong> Nome: </strong> ${nome} <br> <strong> Profissão: </strong> ${profissao}`
      
    }
}
btn.addEventListener("click",gerador)
