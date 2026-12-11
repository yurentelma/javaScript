function indice(min, max) {
      return Math.floor(Math.random() * (max - min + 1))+min;
    }
    function jogar() {
      let jogada = document.getElementById("jogada").value;
      let resposta = document.getElementById("resposta");
      let jogadas=["Pedra",
      "Papel",
      "Tesoura"];
      let i = indice(0, 2);
      let jogadaDoCompt = jogadas[i];

      if(jogadaDoCompt==jogada) {
        resposta.textContent="É um empate o computador também escolheu "+jogadaDoCompt;
        resposta.style.color = "green";
      }

      else if(jogadaDoCompt=="Pedra" && jogada=="Papel" || jogadaDoCompt=="Papel" && jogada=="Tesoura" || jogadaDoCompt=="Tesoura" && jogada=="Pedra") {
        resposta.textContent = "Parabéns você ganhou o computador escolheu " + jogadaDoCompt;
        resposta.style.color = "green";
      }

      else {
        resposta.textContent="Você perdeu o computador escolheu " + jogadaDoCompt;
        resposta.style.color="red";
      }
    } 