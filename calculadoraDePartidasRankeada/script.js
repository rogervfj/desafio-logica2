function calcularRank(){
 const inputHero = document.getElementById("hero");
 let nomeHeroi = inputHero.value;

 const inputWin = document.getElementById("win");
 let vitoria = parseInt(inputWin.value);

 const inputFoul = document.getElementById("foul");
 let derrota = parseInt(inputFoul.value);

 if(isNaN(vitoria)) vitoria = 0;
 if (isNaN(derrota)) derrota =0;

 let saldo = vitoria - derrota;
 let nivel=" ";

 switch(true){
    case(saldo > 0 ) && (saldo < 11):
      nivel= "Ferro"
      break;
    case(saldo >= 11 ) && (saldo < 21):
      nivel= "Bronze"
      break;
    case(saldo >= 21 ) && (saldo < 51):
      nivel= "Prata"
      break;
    case(saldo >= 51 ) && (saldo < 81):
      nivel= "Ouro"
      break; 
    case(saldo >= 81 ) && (saldo < 91):
      nivel= "Diamante"
      break;
    case(saldo >= 91 ) && (saldo < 101):
      nivel= "Lendário"
      break;
    case(saldo > 100 ):
      nivel= "imortal"
      break;
    default:   
      alert("O heroi : "+nomeHeroi+ "  tem saldo " +saldo+" portanto não tem nível");
    return;
  }
 alert("O heroi : "+nomeHeroi+ "  tem saldo " +saldo+" e está no nível: "+nivel);

 inputHero.value = " ";
 inputWin.value = " ";
 inputFoul.value = " ";
}