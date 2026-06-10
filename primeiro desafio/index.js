console.log("começando o desafio");
let nomeHeroi= "Murdock";
let quantidadeDeXp= 15000;
let nivel= " ";

switch(true){
    case(quantidadeDeXp > 0 ) && (quantidadeDeXp < 1001):
      nivel= "Ferro"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 1000 ) && (quantidadeDeXp < 2001):
      nivel= "Bronze"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 2000 ) && (quantidadeDeXp < 5001):
      nivel= "Prata"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 5000 ) && (quantidadeDeXp < 7001):
      nivel= "Ouro"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 7000 ) && (quantidadeDeXp < 8001):
      nivel= "Platina"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 8000 ) && (quantidadeDeXp < 9001):
      nivel= "Ascendente"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 9000 ) && (quantidadeDeXp < 10001):
      nivel= "Imortal"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    case(quantidadeDeXp > 10000 ):
      nivel= "Radiante"
      console.log("O heroi de nome: "+nomeHeroi+ " está no nível "+nivel);
    break;
    default:       
      console.log("O heroi de nome: "+nomeHeroi+ " não tem nível" ); 
}

