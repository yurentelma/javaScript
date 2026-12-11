let hora = 12
let foto = document.createElement("img")
let mensagem = document.getElementById(`mensagem`)
let img = document.getElementById(`foto`)
let corpo = document.body;
if(hora < 12){
    mensagem.textContent = `São ${hora} horas, bom dia!`
    corpo.style.backgroundColor = `#f1b36b`
    foto.src = `1767095257984.png`
    foto.alt = `foto da manhã`
    img.appendChild(foto)
}else if(hora >= 12 && hora < 18){
    mensagem.classList("estilo")
    mensagem.textContent = `São ${hora} horas, boa tarde!`
    corpo.style.backgroundColor = "#dbdbe9"
    foto.src = `1767096313310.png`
    foto.alt = `foto da tarde`
    img.appendChild(foto)
}else{
    corpo.style.backgroundColor = "#05184b"
    mensagem.textContent = `São ${hora} horas, boa noite!`
    foto.src = `1767095449316.png`
    foto.alt = `foto da noite`  
    img.appendChild(foto)
}