function ativarContagem() {
  //document.getElementById("temp").innerHTML = "Começou a contar!";
  // Ativa a function apenas uma vez, após o tempo determinado
  //tempo = setTimeout(function () {
  // document.getElementById("temp").innerHTML = "Executou o setTimeout";
  //}, 5000);

  tempo = setInterval(function () {
    let cronometro = document.getElementById("temp").innerHTML;
    let soma = parseInt(cronometro) - 1;
    document.getElementById("temp").innerHTML = soma;
    if (soma <= 0) {
      document.getElementById("temp").innerHTML = "Tempo Encerrado!";
      return pararContagem();
    } else {
      document.getElementById("temp").innerHTML = soma;
    }
  }, 1000);
}

function pararContagem() {
  // Para a function do tempo
  clearInterval(tempo);
}
